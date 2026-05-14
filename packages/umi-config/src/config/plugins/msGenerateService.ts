import { generateService as umiGenerateService } from '@umijs/openapi';
import chalk from 'chalk';

import type { GenerateServiceProps } from '@umijs/openapi';
import type { IApi } from 'umi';
export type MsGenerateServicePropsType = GenerateServiceProps;

export default (api: IApi) => {
  api.describe({
    key: 'msGenerateService',
    config: {
      schema(joi) {
        return joi.array().example([
          {
            projectName: 'yourApiFileName',
            namespace: 'API'
          }
        ]);
      },
      onChange: api.ConfigChangeType.reload
    },
    enableBy: api.EnableBy.config
  });
  api.onStart(() => {
    console.log(chalk.gray('info  - msGenerateService'));
    const msService = api.userConfig.msGenerateService;
    if (process.env.UMI_API && msService instanceof Array) {
      Promise.all(
        msService.map((serviceItem) =>
          umiGenerateService({
            projectName: 'yourApiFileName',
            namespace: 'API',
            ...serviceItem
          })
        )
      );
    }
  });
};
