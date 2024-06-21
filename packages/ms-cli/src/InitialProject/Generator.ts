import chalk from 'chalk';
// @ts-ignore
import downloadGitRepo from 'download-git-repo'; // 本身不支持 Promise
import fs from 'fs-extra';
import inquirer from 'inquirer';
import path from 'path';
import util from 'util'; // Promise
import { wrapLoading } from '../utils';

const frames = ['react', 'vue'];

const userSimpleSelectedFrame = {
  react: {
    downloadUrl: `direct:https://codelab.msxf.com/public-repo/project.git`
  },
  vue: {
    downloadUrl: `direct:https://gitlab.msxf.com//platform-arch/dev1/project.git`
  }
};

export default class Generator {
  private name: string;
  private targetDir: string;
  private downloadGitRepo: Function;

  constructor(name: string, targetDir: string) {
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
        choices: frames
      }
    ]);
  }

  // 获取项目名称，描述
  async inquirerFn() {
    return inquirer.prompt([
      {
        type: 'input',
        name: 'projectName',
        message: '请输入项目名称' + chalk.gray('(例: audit)')
      },
      {
        type: 'input',
        name: 'projectDescription',
        message: `请输入项目简介: ${chalk.gray('(例: 审计前管项目)')})`
      }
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
            name: 'umi4模板',
            value: 'ms-template'
          },
          {
            name: 'umi3模板',
            value: 'ms-template-bfe'
          },
          {
            name: 'devops模板',
            value: 'devops-template'
          },
          {
            name: 'devops模板(umi4)',
            value: 'devops-umi4'
          }
        ]
      }
    ]);
  }

  // 下载远程模板
  async download(downloadUrl = '', branch = 'master') {
    // 1）拼接下载地址
    const requestUrl = `${downloadUrl}#${branch}`;

    const { projectName = '默认名称', projectDescription = '默认描述' } = await this.inquirerFn();
    // 2）调用下载方法

    wrapLoading(
      this.downloadGitRepo, // 远程下载方法
      'Waiting for file write...', // 加载提示信息
      requestUrl, // 参数1: 下载地址
      path.resolve(process.cwd(), this.targetDir), // 参数2: 创建位置
      { clone: true }
    ).then(() => {
      console.log(`\r\nSuccessfully created project ${chalk.cyan(this.name)}`);

      // 重写package中的name、description等项目信息
      const pkg = process.cwd() + `/${this.name}/package.json`;
      const content = JSON.parse(fs.readFileSync(pkg, 'utf8'));
      content.name = projectName;
      content.description = projectDescription;
      // 格式化
      const result = JSON.stringify(content, null, 2);
      fs.writeFileSync(pkg, result, 'utf-8');

      console.log('使用yarn安装依赖\r\n');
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
    const { downloadUrl } = userSimpleSelectedFrame[frame as 'react' | 'vue'];

    // 3) 获取开发模型
    const { reactType } = await this.getFeorBfeFn();

    // 4）下载模板到模板目录
    try {
      await this.download(downloadUrl, reactType);
    } catch (error) {
      console.log(
        chalk.red(
          chalk.red(
            '\r\n本地git初始化失败：1、请访问：https://codelab.msxf.com/public-repo/project'
          ),
          chalk.red(
            '\r\n本地git初始化失败：2、确保设置 \r\ngit config --global user.email "" \r\ngit config --global user.name ""'
          )
        )
      );
    }
  }
}
