import type { ExecSyncOptionsWithBufferEncoding } from 'child_process';
/**
 * 控制台动画展示
 * @param {promises} fn promises函数
 * @param {string} message 提示信息
 * @param  {...any} args promises函数更多参数
 */
declare const wrapLoading: (fn: Function, message: string, ...args: any) => Promise<any>;
declare const MsVersions: string;
declare const execUmiCommand: (command: string, options?: ExecSyncOptionsWithBufferEncoding) => void;
declare const jestCommand: (options?: any) => void;
declare const deleteFiles: () => void;
export { MsVersions, wrapLoading, execUmiCommand, jestCommand, deleteFiles };
