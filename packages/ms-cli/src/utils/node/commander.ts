import { Command } from 'commander';
import dedent from 'dedent';

import { install } from './installNode';
import { list } from './list';
import { off } from './off';
import { on } from './on';

export interface CommandOptions {
  current?: boolean;
  global?: boolean;
}

const clog = console.log;

export default {
  apply(program: Command) {
    program
      ?.command('node')
      .description('切换本地 Node 版本')
      .option('-c, --current', '仅当前窗口生效（默认）')
      .option('-g, --global', '全局生效')
      .option('--unv [unv]', '版本')
      .argument('[version]', 'cloud-cli node <version>', null)
      .addHelpText(
        'after',
        dedent(`
        Commands:
        cloud-cli node 16     切换当前窗口为 16 版本，-g 切换全局
        cloud-cli node on     打开 CLOUD CLI Node 功能
        cloud-cli node off    关闭 CLOUD CLI Node 功能
        cloud-cli node list   查看支持的 Node 版本
      `)
      )
      .action((argv, options) => {
        switch (argv) {
          case null:
          case 'list':
            list();
            break;
          case 'off':
            off();
            break;
          case 'on':
            on();
            break;
          case 'uninstall':
            clog('待开发 uninstall', argv, options);
            // tood 待开发
            break;
          default:
            // 为了方便，采用这种简写
            // 全写：cloud-cli node --version 18
            // clog('default', argv, options)
            install(argv, options);
            break;
        }
      });
  }
};
