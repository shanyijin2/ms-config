/**
 * 自动拉取更新马上云所有项目
 */
const fs = require('fs'); // 文件系统模块
const { exec, execSync } = require('child_process'); // 执行shell命令
let num = 0; // 用于数量统计
/**
 * 应用列表信息
 * '应用名称':'gitlab远程仓库地址|目标分支名称（默认为master）'
 */
const appsPortalSrc = {
  // 平台业务服务
  'gc-portal-fe': 'http://codelab.msxf.com/gc-common/gc-portal-fe.git|master',
  'gc-message-fe': 'http://codelab.msxf.com/gc-common/gc-message-fe.git',
  'gc-product-fe': 'http://codelab.msxf.com/gc-common/gc-product-fe.git',
  'gc-helper-fe': 'http://codelab.msxf.com/gc-support/gc-helper-fe.git',
  'gc-audit-fe': 'http://codelab.msxf.com/gc-security/gc-audit-fe.git',
  'gc-workorder-fe': 'http://codelab.msxf.com/gc-support/gc-workorder-fe.git',
  'gc-enterprise-fe': 'http://codelab.msxf.com/gc-user/gc-enterprise-fe.git',
  'gc-user-fe': 'http://codelab.msxf.com/gc-user/gc-user-fe.git',
  'gc-tenant-fe': 'http://codelab.msxf.com/gc-user/gc-tenant-fe.git',
  'gc-quota-fe': 'http://codelab.msxf.com/gc-transaction/gc-quota-fe.git',
  'gc-cost-fe': 'http://codelab.msxf.com/gc-transaction/gc-cost-fe.git',
  'gc-buy-fe': 'http://codelab.msxf.com/gc-transaction/gc-buy-fe.git',
  'gc-resource-fe': 'http://codelab.msxf.com/gc-resource/gc-resource-fe.git',
  'gc-ecs-fe': 'http://codelab.msxf.com/gc-ecs/gc-ecs-fe.git',
  'gc-vpc-fe': 'http://codelab.msxf.com/gc-sub-net/gc-vpc-fe.git',
  'gc-vpn-fe': 'http://codelab.msxf.com/gc-sub-net/gc-vpn-fe.git',
  'gc-dc-fe': 'http://codelab.msxf.com/gc-sub-net/gc-dc-fe.git',
  'gc-eci-fe': 'http://codelab.msxf.com/gc-container-product/gc-eci-fe.git',
  'gc-mck-fe': 'http://codelab.msxf.com/gc-container-product/gc-mck-fe.git',
  'gc-mcr-fe': 'http://codelab.msxf.com/gc-container-product/gc-mcr-fe.git',
  'gc-nas-fe': 'http://codelab.msxf.com/gc-nas/gc-nas-fe.git',
  'gc-oss-fe': 'http://codelab.msxf.com/gc-oss/gc-oss-fe.git',
  'gc-slb-fe': 'http://codelab.msxf.com/gc-sub-lb/gc-slb-fe.git',
  'gc-kms-fe': 'http://codelab.msxf.com/gc-kms/gc-kms-fe.git',
  'gc-rds-fe': 'http://codelab.msxf.com/gc-rds/gc-rds-fe.git',
  'gc-redis-fe': 'http://codelab.msxf.com/gc-redis/gc-redis-fe.git',
  'gc-dts-fe': 'http://codelab.msxf.com/gc-dts/gc-dts-fe.git',
  'gc-shardsp-fe': 'http://codelab.msxf.com/gc-shardsp/gc-shardsp-fe.git',
  'gc-seata-fe': 'http://codelab.msxf.com/gc-seata/gc-seata-fe.git',
  'gc-elastic-fe': 'http://codelab.msxf.com/gc-elastic/gc-elastic-fe.git',
  'gc-kafka-fe': 'http://codelab.msxf.com/gc-kafka/gc-kafka-fe.git',
  'gc-rcc-fe': 'http://codelab.msxf.com/gc-rcc/gc-rcc-fe.git',
  'gc-dns-fe': 'http://codelab.msxf.com/gc-dns/gc-dns-fe.git',
  'gc-kvrocks-fe': 'http://codelab.msxf.com/gc-kv/gc-kvrocks-fe.git',
  'gc-log-fe': 'http://codelab.msxf.com/gc-log/gc-log-fe.git',
  'gc-cmt-fe': 'http://codelab.msxf.com/gc-cmt/gc-cmt-fe.git',
  'gc-cwpp-fe': 'http://codelab.msxf.com/gc-cwpp/gc-cwpp-fe.git',
  'gc-waf-fe': 'http://codelab.msxf.com/gc-waf/gc-waf-fe.git'
};

const appsBackendSrc = {
  'gc-backend-bfe': 'http://codelab.msxf.com/gc-common/gc-backend-bfe.git',
  'gc-menu-bfe': 'http://codelab.msxf.com/gc-common/gc-menu-bfe.git',
  'gc-task-bfe': 'http://codelab.msxf.com/gc-common/gc-task-bfe.git',
  'gc-message-bfe': 'http://codelab.msxf.com/gc-common/gc-message-bfe.git',
  'gc-ros-bfe': 'http://codelab.msxf.com/gc-common/gc-ros-bfe.git',
  'gc-event-bfe': 'http://codelab.msxf.com/gc-common/gc-event-bfe.git',
  'gc-auth-bfe': 'http://codelab.msxf.com/gc-security/gc-auth-bfe.git',
  'gc-audit-bfe': 'http://codelab.msxf.com/gc-security/gc-audit-bfe.git',
  'gc-gw-bfe': 'http://codelab.msxf.com/gc-security/gc-gw-bfe.git',
  'gc-tenant-bfe': 'http://codelab.msxf.com/gc-user/gc-tenant-bfe.git',
  'gc-user-bfe': 'http://codelab.msxf.com/gc-user/gc-user-bfe.git',
  'gc-resource-bfe': 'http://codelab.msxf.com/gc-resource/gc-resource-bfe.git',
  'gc-cboot-bfe': 'http://codelab.msxf.com/gc-resource/gc-cboot-bfe.git',
  'gc-osinstall-bfe': 'http://codelab.msxf.com/gc-bops/gc-osinstall-bfe.git',
  'gc-sysops-bfe': 'http://codelab.msxf.com/gc-bops/gc-sysops-fe.git',
  'gc-pcm-bfe': 'http://codelab.msxf.com/gc-bops/gc-pcm-bfe.git',
  'gc-quota-bfe': 'http://codelab.msxf.com/gc-transaction/gc-quota-bfe.git',
  'gc-ecs-bfe': 'http://codelab.msxf.com/gc-ecs/gc-ecs-bfe.git',
  'gc-dc-bfe': 'http://codelab.msxf.com/gc-sub-net/gc-dc-bfe.git',
  'gc-vpn-bfe': 'http://codelab.msxf.com/gc-sub-net/gc-vpn-bfe.git',
  'gc-vpc-bfe': 'http://codelab.msxf.com/gc-sub-net/gc-vpc-bfe.git',
  'gc-mck-bfe': 'http://codelab.msxf.com/gc-container-product/gc-mck-bfe.git',
  'gc-lb-bfe': 'http://codelab.msxf.com/gc-sub-lb/gc-lb-bfe.git',
  'gc-nas-bfe': 'http://codelab.msxf.com/gc-nas/gc-nas-bfe.git',
  'gc-image-bfe': 'http://codelab.msxf.com/gc-container-ability/gc-image-bfe.git',
  'gc-rds-bfe': 'http://codelab.msxf.com/gc-rds/gc-rds-bfe.git',
  'gc-dts-bfe': 'http://codelab.msxf.com/gc-dts/gc-dts-bfe.git',
  'gc-elastic-bfe': 'http://codelab.msxf.com/gc-elastic/gc-elastic-bfe.git',
  'gc-kafka-bfe': 'http://codelab.msxf.com/gc-kafka/gc-kafka-bfe.git',
  'gc-rcc-bfe': 'http://codelab.msxf.com/gc-rcc/gc-rcc-bfe.git',
  'gc-etcd-bfe': 'http://codelab.msxf.com/gc-kv/gc-etcd-bfe.git',
  'gc-dns-bfe': 'http://codelab.msxf.com/gc-dns/gc-dns-bfe.git',
  'gc-logs-bfe': 'http://codelab.msxf.com/gc-log/gc-logs-fe.git',
  'gc-cmt-bfe': 'http://codelab.msxf.com/gc-cmt/gc-cmt-bfe.git',
  'gc-rcc-sync-bfe': 'http://codelab.msxf.com/gc-foundation/gc-rcc-sync-bfe.git',
  'gc-kvrocks-bfe': 'http://codelab.msxf.com/gc-kv/gc-kvrocks-bfe.git'
  // 'gc-cwpp-bfe': 'http://codelab.msxf.com/gc-cwpp/gc-cwpp-bfe.git',
  // 'gc-waf-bfe': 'http://codelab.msxf.com/gc-waf/gc-waf-bfe.git',
};

const appsSrc = process.env.projectType === 'portal' ? appsPortalSrc : appsBackendSrc;
const targetDirectory = `./scripts/${process.env.projectType}-apps`;
/**
 * 检查本地仓库分支是否存在
 * @param {string} cwd 本地仓库地址
 * @param {string} branchName 目标分支名称
 * @param {string} projectName 项目名称
 * @returns
 */
function checkBranchExists(cwd, branchName, projectName) {
  try {
    // 列出所有本地分支
    const branchesOutput = execSync('git branch --list', { cwd, encoding: 'utf8' });
    // 解析输出，去除前导星号和空白字符
    const branches = branchesOutput
      .split('\n')
      .map((branch) => branch.trim())
      .filter((branch) => branch) // 移除空字符串
      .map((branch) => branch.replace(/^\*?\s*/, '')); // 移除任何前导星号和空格
    // 检查目标分支是否存在
    return branches.includes(branchName);
  } catch (error) {
    console.error(`${projectName}检查分支时出错: ${error.message}`);
    return false;
  }
}
/**
 * 本地存在目标分支时，切换分支并更新
 * @param {string} cwd 本地仓库地址
 * @param {string} branchName 目标分支名称
 * @param {string} projectName 项目名称
 * @returns
 */
function checkoutAndPullBranch(cwd, branchName, projectName) {
  try {
    const currBranchName = execSync('git rev-parse --abbrev-ref HEAD', { cwd, encoding: 'utf8' });
    // 查看本地当前分支并与目标分支对比，看是否需要切换分支
    if (currBranchName?.trim() !== branchName) {
      execSync(`git checkout ${branchName}`, { cwd, encoding: 'utf8' });
    }
    try {
      execSync('git pull', { cwd, encoding: 'utf8' });
      console.log(`${++num}.${projectName}切换更新${branchName}分支成功`);
    } catch (error) {
      console.error(`${projectName}更新${branchName}分支时出错: ${error.message}`);
    }
  } catch (error) {
    console.error(`${projectName}切换${branchName}分支时出错: ${error.message}`);
  }
}
/**
 * 本地分支不存在，基于源分支创建并切换
 * @param {string} cwd 本地仓库地址
 * @param {string} branchName 目标分支名称
 * @param {string} projectName 项目名称
 * @returns
 */
function createAndPullBranch(cwd, branchName, projectName) {
  try {
    // 是否需要git fetch 更新本地仓库对远程仓库的信息
    // execSync('git fetch', { cwd, encoding: 'utf8' });
    execSync(`git checkout -b ${branchName} origin/${branchName}`, { cwd, encoding: 'utf8' });
    console.log(`${++num}.${projectName}创建切换${branchName}分支成功`);
  } catch (error) {
    console.error(`${projectName}创建切换${branchName}分支时出错: ${error.message}`);
  }
}

/**
 * 查看远程仓库是否存在目标分支，若存在则拉取并切换成目标分支
 * @param {string} cwd 本地仓库地址
 * @param {string} branchName 目标分支名称
 * @param {string} projectName 项目名称
 * @returns
 */
function checkAndPullRemoteBranch(cwd, branchName, projectName) {
  exec(
    `git show-ref refs/remotes/origin/${branchName}`,
    {
      cwd,
      encoding: 'utf8'
    },
    (error, stdout) => {
      // 远程仓库不存在目标分支时，会报错
      if (error) {
        console.error(`${projectName}检查远程${branchName}分支时出错: ${error.message}`);
      } else {
        if (stdout) {
          const exists = checkBranchExists(cwd, branchName, projectName);
          // 本地分支存在，则切换到本地分支
          if (exists) {
            checkoutAndPullBranch(cwd, branchName, projectName);
          } else {
            // 本地分支不存在，基于源分支创建并切换
            createAndPullBranch(cwd, branchName, projectName);
          }
        }
      }
    }
  );
}

/**
 * 克隆仓库
 * @param {string} projectName - 仓库名称
 * @param {string} repoPath - 仓库URL
 */
function cloneRepository(branchName, projectName, repoPath) {
  const cwd = `${targetDirectory}/${projectName}`;
  // 检查本地仓库是否已经存在
  if (fs.existsSync(cwd)) {
    checkAndPullRemoteBranch(cwd, branchName, projectName);
  } else {
    console.log(`正在克隆 ${projectName}...`);
    exec(`git clone ${repoPath} ${cwd}`, (error) => {
      if (error) {
        console.error(`克隆 ${projectName} 出错:`, error);
        return;
      }
      console.log(`${projectName} 克隆成功，分支切换中...`);
      checkAndPullRemoteBranch(cwd, branchName, projectName);
    });
  }
}

// 创建项目目录（如果不存在）
if (!fs.existsSync(targetDirectory)) {
  fs.mkdirSync(targetDirectory);
}
// 遍历对象并克隆每个仓库
Object.entries(appsSrc).forEach(([projectName, repoUrl]) => {
  const splitUrl = repoUrl.split('|');
  const branchName = splitUrl[1] || 'master';
  const repoPath = splitUrl[0];
  cloneRepository(branchName, projectName, repoPath);
});
