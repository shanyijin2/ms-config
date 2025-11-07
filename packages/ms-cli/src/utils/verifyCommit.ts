import assert from 'assert';

import chalk from 'chalk';

import { readFileSync } from 'fs';

function removeComment(msg: string) {
  return msg.replace(/^#.*[\n\r]*/gm, '');
}

// git message 校验
const verifyCommitFn = (args: any) => {
  const msgPath = args?.[0] || process.env.GIT_PARAMS;

  assert(msgPath, 'msgPath is required');

  let msg = readFileSync(msgPath!, 'utf-8').trim();
  msg = removeComment(msg);

  const scope = [
    'feat',
    'fix',
    'chore',
    'docs',
    'types',
    'style',
    'merge',
    'build',
    'test',
    'revert',
    'refactor',
    'perf',
    'release'
  ];

  const commitRE = new RegExp(
    `^((${''}(${scope.join('|')})(\\(.+\\))?:)|(Merge|Revert|Version)) .{1,50}`,
    'i'
  );
  if (!commitRE.test(msg)) {
    console.log();
    console.log(`Error: ${chalk.red(`commit message: ${msg} 无效. `)}`);
    console.log();
    console.log(`commit message 请按照如下规约提交.`);
    console.log(`<关键字>(<可选项-模块>): <描述>`);
    console.log(`Examples:`);
    console.log(`  以下示例 commit-msg 括号及括号中的内容为${chalk.green('可选')}的`);
    console.log(chalk.green(`  feat(运维授权): 新增xx`));
    console.log(chalk.green(`  fix(运维授权): 修复xx`));
    console.log(chalk.green(`  chore(运维授权): 更新xx`));
    console.log(chalk.green(`  types(运维授权): 类型xx`));
    console.log(chalk.green(`  style(运维授权): 样式xx`));
    console.log(chalk.green(`  merge(运维授权): 合并xx`));
    console.log(chalk.green(`  build(运维授权): 构建xx`));
    console.log(chalk.green(`  test(运维授权): 测试xx`));
    console.log(chalk.green(`  docs(运维授权): 注释xx`));
    console.log(chalk.green(`  revert(运维授权): 恢复xx`));
    console.log(chalk.green(`  refactor(运维授权): 重构xx`));
    console.log(chalk.green(`  perf(运维授权): 性能优化`));

    console.log();

    process.exit(1);
  }
};

export { verifyCommitFn };
