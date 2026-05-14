import { execSync } from 'child_process';
import fs from 'fs-extra';
import { fileURLToPath } from 'node:url';
import os from 'os';
import path from 'path';

const createVersionsFile = () => {
  console.log('createVersionsFile start');
  let str = '# 供 cloud-cli.sh 使用\n';

  for (const i in nodeVersions) {
    const item = nodeVersions[i];
    str += `${i}=${item.version}-${item.tag}\n`;
  }
  const targetPath = path.resolve(os.homedir(), '.cloud-cli');
  if (!fs.existsSync(targetPath)) {
    fs.mkdirSync(targetPath);
  }
  fs.writeFileSync(path.join(targetPath, 'nodeVersions'), str);
  console.log('createVersionsFile end');
};

// ESM 模式无法获取 __filename 和 __dirname，/lib/cli.js 所在位置
export const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

// 获取 cli npm 包所安装的位置，cli 工程目录
export function getCliPath() {
  return path.resolve(__dirname, '../');
}
// const stdout = execSync('where git', { encoding: 'utf8' });
let command = os.platform() === 'win32' ? 'where git' : 'which git';
// const stdout = execSync('zsh -c "where git"', { encoding: 'utf8' });
const stdout = execSync(command, { encoding: 'utf8' });
const binPath = stdout.split(/\r?\n/g)[0];
const gitPathStr = binPath.replace(/Git(\S*)/, 'Git');

function fixBashConfig() {
  if (gitPathStr) {
    const gitBashConfigPath = path.join(gitPathStr, 'etc', 'git-bash.config');
    const cliBashConfigPath = path.resolve(getCliPath(), './config/git-bash.config');

    // 修复 git bash 配置文件
    if (fs.existsSync(gitBashConfigPath)) {
      const gitBashContent = fs.readFileSync(gitBashConfigPath);
      const cliBashContent = fs.readFileSync(cliBashConfigPath);
      if (gitBashContent.includes(cliBashContent)) {
        // logger.yellow(recMsg);
      } else {
        fs.appendFileSync(gitBashConfigPath, '\n' + cliBashContent);
        console.log('[MS CLI] 已修复 Git Bash 配置文件');
      }
    } else {
      fs.copyFileSync(cliBashConfigPath, gitBashConfigPath);
      console.log('[MS CLI] 已修复 Git Bash 配置文件');
    }
  }
}

function initShellConfig() {
  if (gitPathStr) {
    // 安装 node 相关的脚步
    const targetCliNodeShell = path.join(gitPathStr, 'etc', 'profile.d', 'cloud-cli.sh');
    const cliNodeShellConfig = path.resolve(getCliPath(), './config/cloud-cli.sh');
    if (fs.existsSync(targetCliNodeShell)) {
      fs.removeSync(targetCliNodeShell);
    }
    fs.copyFileSync(
      cliNodeShellConfig, // 源文件
      targetCliNodeShell // 目标文件
    );
  }
}

// 添加用户环境变量
function addUserPath() {
  execSync('setx MS_CLI_NODE_BIN "%USERPROFILE%\\bin"');
  execSync('setx MS_CLI_NODE_GLOBAL "%APPDATA%\\npm"');
}

try {
  createVersionsFile();
  fixBashConfig();
  initShellConfig();
  addUserPath();
  console.log('[MS CLI] 安装成功，请重新打开终端窗口!');
} catch (error) {
  console.log('[MS CLI] 安装失败', error);
}
