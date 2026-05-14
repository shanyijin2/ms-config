import { execSync } from 'child_process';
import fse from 'fs-extra';
import path from 'path';

export function hasPnpm() {
  try {
    execSync('pnpm --version', { stdio: 'ignore' });
    return true;
  } catch (err) {
    return false;
  }
}

export function isGitRepo() {
  const gitPath = path.resolve(getCurrentPath(), '.git');
  return fse.existsSync(gitPath);
}

export function hasGit() {
  try {
    execSync('git --version', { stdio: 'ignore' });
    return true;
  } catch (err) {
    return false;
  }
}

export function isInGitBash() {
  const { SHELL: shell } = process.env;
  return shell && shell.includes('Git');
}

export function isInVscode() {
  const { TERM_PROGRAM: term } = process.env;
  return term === 'vscode';
}

export function setEnv(key: string, value: string) {
  process.env[key] = value;
}

export function getEnv(key: string) {
  return process.env[key];
}

export function getGitEnvPath(): string {
  try {
    const res = execSync('where git', {
      encoding: 'utf8',
    });
    const arr = res.trim().split('\n');
    return path.resolve(arr[arr.length - 1], '../');
  } catch (err) {
    return '';
  }
}

export function getShBinDir() {
  const gitPath = getGitEnvPath();
  return path.join(gitPath, '../bin');
}

export function getGitBashShell() {
  const gitPath = getGitEnvPath();
  return path.join(gitPath, '../bin', 'bash.exe');
}

export function getNodeVersion(): string {
  const res = execSync('node -v', {
    encoding: 'utf8',
  });
  return res.trim().split('\n')[0];
}

export function getNodePaths(): string[] {
  const res = execSync('where node', {
    encoding: 'utf8',
  });
  return res.trim().split('\n');
}

export function getNpmGlobalPath(): string {
  const res = execSync('npm get prefix', {
    encoding: 'utf8',
  });
  return res.trim().split('\n')[0];
}

export function getDefaultNpmGlobalPath(): string {
  return path.join(process.env.APPDATA as string, 'npm');
}

// 获取用户执行命令时所在的位置
export function getCurrentPath() {
  return process.cwd();
}

// 获取文件路径后缀名 example.txt --> .txt
export function getFileSuffix(filePath: string) {
  if (!filePath) {
    return '';
  }
  const res = filePath.split('.');
  if (res.length > 1) {
    return '.' + res[res.length - 1];
  }
  return '';
}
