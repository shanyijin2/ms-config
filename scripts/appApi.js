/**
 * 自动拉取所有子项目项的接口
 * 注意事项： 被注释的接口已过滤掉；无法识别接口是否被导入使用，因此未被使用的接口暂未过滤；
 */
const fs = require('fs').promises;
const path = require('path');
const glob = require('glob');
const XLSX = require('xlsx');

// 定义目标目录
const targetDirectory = `./scripts/${process.env.projectType}-apps`;
const outputFilePath = `./scripts/${process.env.projectType}-api.xlsx`; // 修改输出文件路径
// 查询目标地址，没有目标地址就查询所有的接口地址
const targetUrl = [
  //  '/noauth/verify-center/web/',
];

// 匹配以restfull中常用的请求方式和(开头，换行符和空字符可能存在，然后以 '"` 其中之一到 '"` 中的内容部分
// const apiPathRegex = /\.(get|post|put|patch|delete)(?:<.*>)?\(\s*(?:\n\s*)?['"`]([^'"`]+)['"`]/g;
// 捕获以"("开头。以[,)]结尾的内容
const apiPathRegex = /\.(get|post|put|patch|delete)(?:<.*>)?\(\s*(?:\n\s*)?([^,)]+)/g;


/**
 * 获取所有子项目的路径列表
 * @returns {Promise<Array>} 子项目路径列表
 */
async function getProjects() {
  return (await fs.readdir(targetDirectory)).filter(async (item) =>
    (await fs.stat(path.join(targetDirectory, item))).isDirectory()
  );
}
/** 过滤掉注释内容 避免注释的接口被采集 */
function filterComments(content) {
  // 第一步：移除 /* ... */ 注释
  let withoutBlockComments = content.replace(/\/\*[\s\S]*?\*\//g, '');

  // 第二步：移除 // 开头的单行注释，并且过滤掉只有注释的行
  let lines = withoutBlockComments.split('\n').filter(line => {
      let trimmedLine = line.trim();
      return !(trimmedLine.startsWith('//') || trimmedLine === '');
  });

  return lines.join('\n');
}

/**
 * 异步从.ts文件中提取API路径
 * @param {string} filePath - 文件路径
 * @returns {Promise<Array>} API路径列表
 */
async function extractApiPaths(filePath) {
  try {
    // 提取所以的url
    const content = await fs.readFile(filePath, 'utf8');
    const removeCommentsContent=filterComments(content);
    const matches = removeCommentsContent.matchAll(apiPathRegex);

    let urls = Array.from(matches, (match) => {
      return {
        method: match[1],
        url: match[2].trim().replace(/[`"']/g,'')
      }
    });
    // 提取url中前缀变量  ${requestPrefix} => requestPrefix   requestPrefix + "/xx"场景未考虑
    const reg = /\$\{([^}]+)\}/;
    const setList = new Set();
    urls.forEach((item) => {
      const math = item.url.match(reg);
      if (math) {
        setList.add(math[1]); // 提取变量名
      }
    });
    // 替换url中的前缀
    Array.from(setList).forEach((item) => {
      // 匹配变量以 const|let|var，值为'xx'，"xx"，`xxx`三种情况
      const prefixReg = new RegExp(`(?:const|let|var)\\s+${item}\\s*=\\s*(['"\`])(.*?)\\1`);
      const match = content.match(prefixReg);
      if (match) {
        urls = urls.map((node) => {
          return {
            method: node.method,
            url: node.url.replace('${' + item + '}', match[2])
          };
        });
      }
    });
    // 过滤一些不以'/'开头的涨数据
    // const filterUrls = urls.filter((item) => item.url.startsWith('/'));
    return urls;
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return [];
  }
}

/**
 * 处理单个应用的数据
 * @param {string} projectName - 应用名称
 * @param {string} servicePath - service文件夹路径
 * @param {Object} workbook - 工作簿对象
 * @returns {Promise<void>}
 */
async function processProject(servicePath) {
  const list = [];
  const tsFiles = glob.sync(`${servicePath}/**/{service,services}/**/*.{t,j}s`, {
    ignore: '**/*.d.ts'
  });
  // 遍历每个.ts文件并提取API路径
  for (const tsFile of tsFiles) {
    const apiPaths = await extractApiPaths(tsFile);
    list.push(...apiPaths);
  }
  // 将所有的api以首字母排序 便于查重
  return list.sort((a, b) => a.url.localeCompare(b.url));
}

// 主函数
async function main() {
  // 获取所有子项目
  const projects = await getProjects();
  // // 初始化工作簿
  const workbook = XLSX.utils.book_new();

  const projectMap = {};
  // 遍历每个子项目
  for await (const project of projects) {
    const projectPath = path.join(targetDirectory, project, 'src');
    // 处理每个应用的数据
    const urlList = await processProject(projectPath);
    projectMap[project] = urlList;
  }
  if (targetUrl.length) {
    // 查询部分接口，所有项目汇总到一个表
    const sheetData = [];
    const totalMap = {};
    let num = 0;
    targetUrl.forEach((item) => {
      totalMap[item] = { startNum: num + 1, endNum: 0 };
      for (const name in projectMap) {
        projectMap[name].forEach((node) => {
          // if(name==='gc-slb-fe'){
          //   console.log('node.url:',node.url);
          // }
          if (node.url.includes(item)) {
            sheetData.push({
              查询接口地址: item,
              应用名称: name,
              完整接口地址: node.url,
              请求方式: node.method
            });
            totalMap[item].endNum = ++num;
          }
        });
      }
    });
    const sheet = XLSX.utils.json_to_sheet(sheetData);
    sheet['!cols'] = [
      { wch: 80 }, // 查询接口地址列宽度
      { wch: 20 }, // 应用名称列宽度
      { wch: 60 }, // 完整接口地址列宽度
      { wch: 20 } // 请求方式的列宽度
    ];
    // 定义合并区域，合并查询接口地址
    const mergeList = [];
    for (const key in totalMap) {
      // { startNum: 1, endNum: 0 } 规避没有数据时，endNum为0
      if (totalMap[key].startNum && totalMap[key].endNum) {
        mergeList.push({
          s: { r: totalMap[key].startNum, c: 0 },
          e: { r: totalMap[key].endNum, c: 0 }
        });
      }
    }
    sheet['!merges'] = mergeList;
    XLSX.utils.book_append_sheet(workbook, sheet, '接口汇总表');
  } else {
    // 查询所有接口，每个项目一个表
    for (const name in projectMap) {
      // 创建Sheet
      const sheetData = projectMap[name]
        // .sort((a, b) => a.url.localeCompare(b.url))
        .map((item) => ({
          接口地址: item.url,
          请求方式: item.method
        }));
      const sheet = XLSX.utils.json_to_sheet(sheetData);
      sheet['!cols'] = [
        { wch: 100 }, // 列宽度
        { wch: 20 } // 接口方式的宽度
      ];
      XLSX.utils.book_append_sheet(workbook, sheet, name);
    }
  }

  // 将数据写入Excel文件
  XLSX.writeFile(workbook, outputFilePath);
}

main().catch((error) => console.error('An error occurred:', error));
