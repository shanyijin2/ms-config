declare const axios: any;
declare const organizationUrl = "direct:https://gitlab.msxf.com/mscloud/";
declare const cookie = "remember_user_token=W1szNDE5XSwiJDJhJDEwJERrRmE1cTI0VkNmaTkzandLemw4c3UiLCIxNjgxODg0OTU0Ljk5NTE2NjUiXQ%3D%3D--d60ee2999207e1f5f0b7994ca7bdf7f9f8dc9905; _gitlab_session=20fd2d30511d1a1ccfc5f6a2a518b16c";
/**
 * 获取模板列表
 * @returns Promise
 */
declare function getReactRepoList(): Promise<any>;
/**
 * 获取VUE模板列表
 * @returns Promise
 */
declare function getVueRepoList(): Promise<any>;
/**
 * 获取版本信息
 * @param {string} repoid 模板id
 * @returns Promise
 */
declare function getReactTagList(repoid: string): Promise<any>;
/**
 * 获取VUE版本信息
 * @param {string} repo 模板名称
 * @returns Promise
 */
declare function getVueTagList(repo: string): Promise<any>;
/**
 * 获取React分支
 * @param {string} repoid 模板id
 * @returns Promise
 */
declare function getReactBranchesList(repoid: string): Promise<any>;
/**
 * 获取vue分支
 * @param {string} repoid 模板id
 * @returns Promise
 */
declare function getVueBranchesList(repoid: string): Promise<any>;
