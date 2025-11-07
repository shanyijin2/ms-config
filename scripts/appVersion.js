/**
 * 自动拉取所有项目的依赖版本，生成xlsx文件
 */
const fs = require('fs').promises;
const path = require('path');
const XLSX = require('xlsx');

// 定义目标目录
const targetDirectory = `./scripts/${process.env.projectType}-apps`;
const outputFilePath = `./scripts/${process.env.projectType}-versions.xlsx`; // 修改输出文件路径
const dependenciesList = ['@msxf/antd-ms', '@msxf/umiconfig', 'antd']; // 需要统计的依赖
// 应用排序,便于应该管理复制粘贴依赖版本信息
const appPortalList = [
  'gc-portal-fe',
  'gc-message-fe',
  'gc-product-fe',
  'gc-helper-fe',
  'gc-audit-fe',
  'gc-workorder-fe',
  'gc-enterprise-fe',
  'gc-user-fe',
  'gc-tenant-fe',
  'gc-quota-fe',
  'gc-cost-fe',
  'gc-buy-fe',
  'gc-resource-fe',
  'gc-ecs-fe',
  'gc-vpc-fe',
  'gc-vpn-fe',
  'gc-dc-fe',
  'gc-eci-fe',
  'gc-mck-fe',
  'gc-mcr-fe',
  'gc-nas-fe',
  'gc-oss-fe',
  'gc-slb-fe',
  'gc-kms-fe',
  'gc-rds-fe',
  'gc-redis-fe',
  'gc-dts-fe',
  'gc-shardsp-fe',
  'gc-seata-fe',
  'gc-elastic-fe',
  'gc-kafka-fe',
  'gc-rcc-fe',
  'gc-dns-fe',
  'gc-kvrocks-fe',
  'gc-log-fe',
  'gc-cmt-fe',
  'gc-cwpp-fe',
  'gc-waf-fe'
];
const appBackendList = [
  'gc-backend-bfe',
  'gc-menu-bfe',
  'gc-task-bfe',
  'gc-message-bfe',
  'gc-ros-bfe',
  'gc-event-bfe',
  'gc-auth-bfe',
  'gc-audit-bfe',
  'gc-gw-bfe',
  'gc-tenant-bfe',
  'gc-user-bfe',
  'gc-resource-bfe',
  'gc-cboot-bfe',
  'gc-osinstall-bfe',
  'gc-sysops-bfe',
  'gc-pcm-bfe',
  'gc-quota-bfe',
  'gc-ecs-bfe',
  'gc-dc-bfe',
  'gc-vpn-bfe',
  'gc-vpc-bfe',
  'gc-mck-bfe',
  'gc-lb-bfe',
  'gc-nas-bfe',
  'gc-image-bfe',
  'gc-rds-bfe',
  'gc-dts-bfe',
  'gc-elastic-bfe',
  'gc-kafka-bfe',
  'gc-rcc-bfe',
  'gc-etcd-bfe',
  'gc-dns-bfe',
  'gc-logs-bfe',
  'gc-cmt-bfe',
  'gc-cwpp-bfe',
  'gc-waf-bfe',
  'gc-rcc-sync-bfe',
  'gc-kvrocks-bfe'
];
const appList = process.env.projectType === 'portal' ? appPortalList : appBackendList;

/**
 * 获取所有子项目的路径列表
 * @returns {Promise<Array>} 子项目路径列表
 */
async function getProjects() {
  return (await fs.readdir(targetDirectory)).filter(async (item) => {
    const stats = await fs.stat(path.join(targetDirectory, item));
    return stats.isDirectory();
  });
}

/**
 * 处理单个应用的数据
 * @param {string} projectName    - 应用名称
 * @param {string} projectPath    - 应用路径
 * @param {Object} workbook    - 工作簿对象
 * @returns {Promise<void>}
 */
async function processProject(projectName, projectPath) {
  const packageJsonPath = path.join(projectPath, 'package.json');
  try {
    const stats = await fs.stat(packageJsonPath);
    if (stats.isFile()) {
      const jsonStr = await fs.readFile(packageJsonPath, 'utf8');
      return JSON.parse(jsonStr) || {};
    }
  } catch (error) {
    console.warn(`No package.json found in project ${projectName}:`, error.message);
    return {};
  }
}

/**
 * 提取依赖项信息
 * @param {Object} dependencies - 依赖信息对象
 * @returns {Object} 提取后的依赖信息
 */
function extractDependencies(dependencies) {
  const map = { name: dependencies.name, version: dependencies.version };
  dependenciesList.forEach((item) => {
    map[item] = dependencies.dependencies?.[item] || dependencies.devDependencies?.[item] || '-';
  });
  return map;
}

// 主函数
async function main() {
  console.log('Starting to fetch project dependencies...');
  const projects = await getProjects();
  const workbook = XLSX.utils.book_new();
  const dependenciesMap = {};

  console.log('Processing projects...');
  // 使用 Promise.all 并行处理项目
  await Promise.all(
    projects.map(async (project) => {
      const projectPath = path.join(targetDirectory, project);
      const dependencies = await processProject(project, projectPath);
      dependenciesMap[project] = dependencies;
    })
  );

  console.log('Summarizing dependencies...');
  const sheetData = projects.map((project) => ({
    ...extractDependencies(dependenciesMap[project]),
    name: project
  }));
  console.log(sheetData);
  const sortSheetData = appList.map(
    (sortAppName) =>
      sheetData.find((item) => item.name === sortAppName) || {
        name: sortAppName
      }
  );

  console.log('Creating Excel sheet...');
  const sheet = XLSX.utils.json_to_sheet(sortSheetData);
  sheet['!cols'] = [{ wch: 20 }, { wch: 25 }, { wch: 25 }, { wch: 25 }];
  XLSX.utils.book_append_sheet(workbook, sheet, '版本汇总表');

  console.log('Writing to Excel file...');
  XLSX.writeFile(workbook, outputFilePath);
  console.log('Excel file created successfully.');
}

main().catch((error) => console.error('An error occurred:', error));
