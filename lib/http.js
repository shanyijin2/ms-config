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
const newOrganizationUrl =
  'direct:https://gitlab.msxf.com/platform-arch/dev1/project';

/* 暂时 */
// TODO

const cookie =
  'remember_user_token=W1szNDE5XSwiJDJhJDEwJERrRmE1cTI0VkNmaTkzandLemw4c3UiLCIxNjgxODg0OTU0Ljk5NTE2NjUiXQ%3D%3D--d60ee2999207e1f5f0b7994ca7bdf7f9f8dc9905; _gitlab_session=20fd2d30511d1a1ccfc5f6a2a518b16c';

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
