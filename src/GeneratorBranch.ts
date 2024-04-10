import chalk from 'chalk';
// @ts-ignore
import downloadGitRepo from 'download-git-repo'; // 本身不支持 Promise
import fs from 'fs-extra';
import inquirer from 'inquirer';
import path from 'path';
import util from 'util'; // Promise
import { wrapLoading } from './utils';

const {
  getReactRepoList,
  getVueRepoList,
  getReactTagList,
  getVueTagList,
  getReactBranchesList,
  getVueBranchesList
} = require('./http');

const frames = ['react', 'vue'];

const userSelectedFrame = {
  react: {
    RepoListFn: getReactRepoList,
    TagListFn: getReactTagList,
    BranchesFn: getReactBranchesList
  },
  vue: {
    RepoListFn: getVueRepoList,
    TagListFn: getVueTagList,
    BranchesFn: getVueBranchesList
  }
};

class Generator {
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

  // 获取用户选择的模板
  async getRepo(getRepoList: any) {
    // 1）从远程拉取模板数据
    const repoList = await wrapLoading(getRepoList, '获取数据...');
    if (!repoList) return;

    // 过滤我们需要的模板名称
    /* 模板下载需要name,而获取分支需要id */
    const repos = repoList.map((item: { name: any; id: any }) => ({
      name: item.name,
      value: {
        id: item.id,
        name: item.name
      }
    }));

    // 2）用户选择自己新下载的模板名称
    const { repo } = await inquirer.prompt({
      name: 'repo',
      type: 'list',
      choices: repos,
      message: '请选择模板'
    });
    // 3）return 用户选择的名称
    return repo;
  }

  // 获取用户选择的版本
  async getTag(getTagList: Function, repo: any) {
    // 1）基于 repo 结果，远程拉取对应的 tag 列表

    const tags = await wrapLoading(getTagList, '获取版本信息...', repo);
    if (!tags) return;

    // 过滤我们需要的 tag 名称
    const tagsList = tags.map((item: any) => item.name);

    // 2）用户选择自己需要下载的 tag
    const { tag } = await inquirer.prompt({
      name: 'tag',
      type: 'list',
      choices: tagsList,
      message: '请选择对应版本'
    });

    // 3）return 用户选择的 tag
    return tag;
  }

  // 获取用户选择的版本
  async getBranches(getBranchesList: Function, repo: any) {
    // 1）基于 repo 结果，远程拉取对应的 tag 列表

    const branches = await wrapLoading(getBranchesList, '获取版本信息...', repo);
    if (!branches) return;

    // 过滤我们需要的 tag 名称
    const branchesList = branches.map((item: any) => item.name);

    // 2）用户选择自己需要下载的 tag
    const { branch } = await inquirer.prompt({
      name: 'branch',
      type: 'list',
      choices: branchesList,
      message: '请选择对应版本'
    });

    // 3）return 用户选择的 tag
    return branch;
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

  // 下载远程模板
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async download(_repoName: string, _branch: string) {
    // 1）拼接下载地址
    const requestUrl = `direct:http://codelab.msxf.com/gc-middleware/gc-kafka-fe.git`;

    const { projectName = '默认名称', projectDescription = '默认描述' } = await this.inquirerFn();
    // 2）调用下载方法

    wrapLoading(
      this.downloadGitRepo, // 远程下载方法
      'Waiting for file write...', // 加载提示信息
      requestUrl, // 参数1: 下载地址
      path.resolve(process.cwd(), this.targetDir), // 参数2: 创建位置
      { clone: true }
    )
      .then(() => {
        console.log(`\r\nSuccessfully created project ${chalk.cyan(this.name)}`);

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

    // 获取接口
    const { RepoListFn, BranchesFn } = userSelectedFrame[frame as 'react' | 'vue'];

    // 2）获取模板名称
    const repo = await this.getRepo(RepoListFn);
    if (!repo.id || !repo.name) return console.log(chalk.red('download template failed'));

    // 3) 获取分支名称
    const branch = await this.getBranches(BranchesFn, repo.id);
    if (!branch) return console.log(chalk.red('download branch failed'));

    // 4）下载模板到模板目录
    await this.download(repo.name, branch);
  }
}

module.exports = Generator;
