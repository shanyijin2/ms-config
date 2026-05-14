import { Installer } from './Installer';
import { CommandOptions } from './commander';
import { list } from './list';
import { nodeVersions } from './config';

export function install(ver: string, options?: CommandOptions) {
  if (ver in nodeVersions) {
    const { version, resourcePath, tag } = nodeVersions[ver];
    const installer = new Installer(version, tag, resourcePath, options);
    installer.install();
  } else {
    list();
  }
}
