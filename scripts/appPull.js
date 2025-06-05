/**
 * 自动拉取所有项目的master最新代码
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 于 package.json 中执行 相对 package.json 路径
// 所有子项目位于此目录下
const packagesDir = './scripts/portal-apps';

try {
  // 读取目录内容
  const packageNames = fs.readdirSync(packagesDir);

  packageNames.forEach((packageName) => {
    const packagePath = path.join(packagesDir, packageName);
    const packageStats = fs.statSync(packagePath);

    // 确保是目录且包含.git目录（表示Git仓库）
    if (packageStats.isDirectory()) {
      const gitDir = path.join(packagePath, '.git');

      if (fs.existsSync(gitDir)) {
        try {
          console.log(`Pulling changes for ${packageName}...`);

          // 执行 git pull
          execSync('git pull', {
            cwd: packagePath,
            stdio: 'pipe',
            encoding: 'utf-8'
          });

          console.log(`${packageName} pulled successfully.`);
        } catch (error) {
          console.error(`Failed to pull for ${packageName}:`, error.stderr || error.message);
        }
      }
    }
  });
} catch (error) {
  console.error('Error reading packages directory:', error.message);
}
