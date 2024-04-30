import chalk from 'chalk';

const prefixes = {
  wait: chalk.cyan('wait') + '  -',
  error: chalk.red('error') + ' -',
  warn: chalk.yellow('warn') + '  -',
  done: chalk.green('done') + ' -',
  info: chalk.cyan('info') + '  -',
  event: chalk.magenta('event') + ' -',
  debug: chalk.gray('debug') + ' -'
};

export function wait(message: string) {
  console.log(prefixes.wait, message);
}

export function error(message: string) {
  console.error(prefixes.error, message);
}

export function warn(message: string) {
  console.warn(prefixes.warn, chalk.yellow(message));
}

export function done(message: string) {
  console.log(prefixes.done, message);
}

export function info(message: string) {
  console.log(prefixes.info, message);
}

export function event(message: string) {
  console.log(prefixes.event, message);
}

export function debug(message: string) {
  if (process.env.DEBUG) {
    console.log(prefixes.debug, message);
  }
}
