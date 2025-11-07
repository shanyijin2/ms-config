import chalk from 'chalk';
import { SingleBar } from 'cli-progress';

export class ProgressBar {
  private bar: SingleBar;

  constructor(title: string) {
    this.bar = new SingleBar({
      format: `[${title}]` + ' |' + chalk.cyan('{bar}') + '| {percentage}% || Speed: {speed} Mb/s',
      barCompleteChar: '\u2588',
      barIncompleteChar: '\u2591',
      hideCursor: true,
      barsize: 30,
    });
  }

  public start() {
    this.bar.start(100, 0, {
      speed: 'N/A',
    });
  }

  public update(percentage: number, speed: string) {
    this.bar.update(percentage, {
      speed,
    });
  }

  public stop() {
    this.bar.stop();
  }
}
