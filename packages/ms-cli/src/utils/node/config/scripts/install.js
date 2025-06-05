const path = require('path');
const os = require('os');
const fs = require('fs');
const nodeVersions = require('../static/nodeVersions.json');

function createVersionsFile() {
  let str = '# 供 ms-cli.sh 使用\n';

  for (let i in nodeVersions) {
    const item = nodeVersions[i];
    str += `${i}=${item.version}-${item.tag}\n`;
  }
  const targetPath = path.resolve(os.homedir(), '.ms-cli');
  if (!fs.existsSync(targetPath)) {
    fs.mkdirSync(targetPath);
  }
  fs.writeFileSync(path.join(targetPath, 'nodeVersions'), str);
}

createVersionsFile();
