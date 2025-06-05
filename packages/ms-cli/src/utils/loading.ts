import ora, { Ora } from 'ora';

class Loading {
  static instance: null | Loading = null;
  private spinner: Ora | undefined;

  static getInstance() {
    if (!Loading.instance) {
      Loading.instance = new Loading();
    }
    return Loading.instance;
  }

  public start(text = 'loading...'): void {
    this.spinner = ora(text);
    this.spinner.start();
  }

  public stop(): void {
    if (this.spinner) {
      this.spinner.stop();
    }
  }
}

export default Loading.getInstance();
