export default class Generator {
    private name;
    private targetDir;
    private downloadGitRepo;
    constructor(name: string, targetDir: string);
    frameFn(): Promise<any>;
    inquirerFn(): Promise<any>;
    getFeorBfeFn(): Promise<any>;
    download(downloadUrl?: string, branch?: string): Promise<void>;
    create(): Promise<void>;
}
