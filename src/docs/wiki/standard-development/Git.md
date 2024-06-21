---
title: Git 相关规约
order: 7
toc: content
group:
  title: 工程规约
  order: 2
---

# Git 分支管理规范(适用于团体云项目)

### 前言

Git 分支管理能有效地协同开发人员之间，以及开发、测试、上线各环节的工作

## 一 分支说明

1.  master 分支（主分支） 线上稳定版本
2.  dev-xxx 分支（迭代分支） 以上线日期为准，创建迭代分支
3.  feature-xxx 分支（需求分支） 需求开发分支
4.  feature-xxx-cicd 分支（联调分支） 和后端进行联调
5.  feature-xxx-sit 分支（提测分支） 提交测试测试分支
6.  release 分支（上线分支） 稳定版本

## 二、分支简明使用流程

##### 快速入口： [上线流程说明][to-online]、[Git管理图谱][git-online]

1. 从迭代需求卡片创建迭代分支。[devops平台快速入口][devops] <img src='/images/other/branch.jpg' />
2. 创建需求分支，创建来源选择创建的dev迭代分支 <img src='/images/other/xuqiu-branch.jpg' />

3. 开发完成合并到 feature-xxx-cicd 进行后端联调
4. 联调完成合并到 feature-xxx-sit 进行提测，交付测试人员测试
5. 上uat，feature-xxx-sit分支合到 dev-xxx 迭代分支,dev-xxx迭代分支进行流水线构建 <img src='/images/other/hebing-branch.jpg' />
6. 上生产环境，dev-xxx 迭代分支合到release 分支 <img src='/images/other/online-branch.jpg' />
7. 上线完成，release会自动合并到master分支

[git-online]: https://weikezhijia.feishu.cn/docx/MzGPdYZ3noZG3DxcIPgcsvOcn6e
[to-online]: https://weikezhijia.feishu.cn/docx/doxcn5ayqyxqCZq4DJfUdeKWRBc
[devops]: http://devops.msxf.local/
