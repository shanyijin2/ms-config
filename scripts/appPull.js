/**
 * 自动拉取所有项目的master最新代码
 */
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// 于 package.json 中执行 相对 package.json 路径
// 所有子项目位于此目录下
const packagesDir = './scripts/portal-apps';

// 同步执行，加快速度
(async () => {
  try {
    // 读取目录内容
    const packageNames = fs.readdirSync(packagesDir);

    const pullPromises = packageNames.map((packageName) => {
      const packagePath = path.join(packagesDir, packageName);
      const packageStats = fs.statSync(packagePath);

      // 确保是目录且包含.git目录（表示Git仓库）
      if (packageStats.isDirectory()) {
        const gitDir = path.join(packagePath, '.git');

        if (fs.existsSync(gitDir)) {
          return new Promise((resolve) => {
            console.log(`Pulling changes for ${packageName}...`);

            // 执行 git pull 异步操作
            exec(
              'git pull',
              {
                cwd: packagePath,
                stdio: 'pipe',
                encoding: 'utf-8'
              },
              (error, stdout, stderr) => {
                if (error) {
                  console.error(`Failed to pull for ${packageName}:`, stderr || error.message);
                } else {
                  console.log(`${packageName} pulled successfully.`);
                }
                resolve();
              }
            );
          });
        }
      }
      return Promise.resolve(); // 非Git仓库的目录直接返回一个已解决的Promise
    });

    // 并发执行所有拉取操作
    await Promise.all(pullPromises);
  } catch (error) {
    console.error('Error reading packages directory:', error.message);
  }
})();
