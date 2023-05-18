const ora = require('ora');

const inquirer = require('inquirer');

const fs = require('fs-extra');

const path = require('path');

const util = require('util'); // Promise

const downloadGitRepo = require('download-git-repo'); // 本身不支持 Promise

const chalk = require('chalk');

const frames = ['react', 'vue'];

const userSimpleSelectedFrame = {
  react: {
    downloadUrl: `direct:https://gitlab.msxf.com//platform-arch/dev1/project.git`,
  },
  vue: {
    downloadUrl: `direct:https://gitlab.msxf.com//platform-arch/dev1/project.git`,
  },
};

// 添加加载动画
async function wrapLoading(fn, message, ...args) {
  const spinner = ora(message);
  spinner.start();

  try {
    // 执行传入方法 fn
    const result = await fn(...args);
    // 状态为修改为成功
    spinner.succeed();
    return result;
  } catch (error) {
    // 状态为修改为失败
    spinner.fail('Request failed, refetch ...');
  }
}

class Generator {
  constructor(name, targetDir) {
    // 目录名称
    this.name = name;
    // 创建位置
    this.targetDir = targetDir;

    // 改造 download-git-repo 支持 promise
    this.downloadGitRepo = util.promisify(downloadGitRepo);
  }

  // 获取开发所用的脚手架
  async frameFn() {
    return inquirer.prompt([
      {
        type: 'list',
        name: 'frame',
        message: '请选择开发脚手架:',
        choices: frames,
      },
    ]);
  }

  // 获取项目名称，描述
  async inquirerFn() {
    return inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: '请输入项目名称' + chalk.gray('(例: audit)'),
      },
      {
        type: 'input',
        name: 'projectDescription',
        message: `请输入项目简介: ${chalk.gray('(例: 审计前管项目)')})`,
      },
    ]);
  }

  async getFeorBfeFn() {
    return inquirer.prompt([
      {
        type: 'list',
        name: 'reactType',
        message: '请选择开发项目:',
        choices: [
          {
            name: '团体云租户端',
            value: 'ms-template',
          },
          {
            name: '团体云后管',
            value: 'ms-template-bfe',
          },
        ],
      },
    ]);
  }

  // 下载远程模板
  async download(downloadUrl = '', branch = 'master') {
    // 1）拼接下载地址
    const requestUrl = `${downloadUrl}#${branch}`;

    /* 临时url */
    // const requestUrl =
    //   'direct:https://gitlab.msxf.com//platform-arch/dev1/project.git#ms-template';

    const { projectName = '默认名称', projectDescription = '默认描述' } =
      await this.inquirerFn();
    // 2）调用下载方法

    wrapLoading(
      this.downloadGitRepo, // 远程下载方法
      'Waiting for file write...', // 加载提示信息
      requestUrl, // 参数1: 下载地址
      path.resolve(process.cwd(), this.targetDir), // 参数2: 创建位置
      { clone: true }
    )
      .then(() => {
        console.log(
          `\r\nSuccessfully created project ${chalk.cyan(this.name)}`
        );

        // 重写package中的name、description等项目信息
        const pkg = process.cwd() + `/${this.name}/package.json`;
        const content = JSON.parse(fs.readFileSync(pkg, 'utf8'));
        content.name = projectName;
        content.description = projectDescription;
        // 格式化
        const result = JSON.stringify(content, null, 2);
        fs.writeFileSync(pkg, result, 'utf-8');

        console.log('团体云项目建议使用yarn安装依赖\r\n');
      })
      .catch((err) => {
        console.log(chalk.red('download template failed'));
        console.log(err);
      });
  }

  // 核心创建逻辑
  async create() {
    // 1) 用户选择vue or react
    const { frame } = await this.frameFn();
    if (frame === frames[1]) {
      return console.log('没有统一规范，后续支持');
    }
    // 2) 获取clone Url
    const { downloadUrl } = userSimpleSelectedFrame[frame];

    // 3) 获取开发模型
    const { reactType } = await this.getFeorBfeFn();

    // 4）下载模板到模板目录
    await this.download(downloadUrl, reactType);
  }
}

module.exports = Generator;
