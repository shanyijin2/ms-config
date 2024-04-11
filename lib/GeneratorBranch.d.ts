export default class Generator {
    private name;
    private targetDir;
    private downloadGitRepo;
    constructor(name: string, targetDir: string);
    frameFn(): Promise<any>;
    getRepo(getRepoList: any): Promise<any>;
    getTag(getTagList: Function, repo: any): Promise<any>;
    getBranches(getBranchesList: Function, repo: any): Promise<any>;
    inquirerFn(): Promise<any>;
    download(_repoName: string, _branch: string): Promise<void>;
    create(): Promise<void>;
}
