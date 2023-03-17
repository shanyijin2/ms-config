const axios = require('axios');

axios.interceptors.response.use((res) => {
  return res.data;
});

/* 组织url */

/* github方式 */
// const organizationUrl = 'shanyijin-cli/';
// const requestUrl = `${organizationUrl}${repo}${tag ? '#' + tag : ''}`;

/* gitlab方式 */
const organizationUrl = 'direct:https://gitlab.msxf.com/mscloud/';

/* 暂时 */
// TODO

const cookie =
  'remember_user_token=W1szNDE5XSwiJDJhJDEwJERrRmE1cTI0VkNmaTkzandLemw4c3UiLCIxNjc4NTE4Mzk5Ljc2MzkyNjciXQ%3D%3D--5443d3ec9debfdba82cf3fb2e0129880a473a8d0; _gitlab_session=8127f0a5297884455a333343693208f7';

/**
 * 获取模板列表
 * @returns Promise
 */
// async function getReactRepoList() {
//   return axios.get('https://api.github.com/orgs/shanyijin-cli/repos');
// }
async function getReactRepoList() {
  return axios.get(
    'https://gitlab.msxf.com/api/v4/projects?search=mscloud&simple=true',
    // 'https://gitlab.msxf.com/api/v4/projects'
    {
      headers: {
        Cookie: cookie,
      },
    }
  );
}

/**
 * 获取VUE模板列表
 * @returns Promise
 */
async function getVueRepoList() {
  return axios.get('https://api.github.com/orgs/shanyijin-cli/repos');
}

/**
 * 获取版本信息
 * @param {string} repoid 模板id
 * @returns Promise
 */
// async function getReactTagList(repo) {
//   return axios.get(`https://api.github.com/repos/shanyijin-cli/${repo}/tags`);
// }

async function getReactTagList(repoid) {
  return axios.get(
    `https://gitlab.msxf.com/api/v4/projects/${repoid}/repository/tags`,
    {
      headers: {
        Cookie: cookie,
      },
    }
  );
}
/**
 * 获取VUE版本信息
 * @param {string} repo 模板名称
 * @returns Promise
 */

async function getVueTagList(repo) {
  return axios.get(`https://api.github.com/repos/shanyijin-cli/${repo}/tags`);
}

/**
 * 获取React分支
 * @param {string} repoid 模板id
 * @returns Promise
 */

async function getReactBranchesList(repoid) {
  return axios.get(
    `https://gitlab.msxf.com/api/v4/projects/${repoid}/repository/branches`,
    {
      headers: {
        Cookie: cookie,
      },
    }
  );
}

/**
 * 获取vue分支
 * @param {string} repoid 模板id
 * @returns Promise
 */

async function getVueBranchesList(repoid) {
  return axios.get(
    `https://gitlab.msxf.com/api/v4/projects/${repoid}/repository/branches`,
    {
      headers: {
        Cookie: cookie,
      },
    }
  );
}

module.exports = {
  organizationUrl,
  getReactRepoList,
  getVueRepoList,
  getReactTagList,
  getVueTagList,
  getReactBranchesList,
  getVueBranchesList,
};
