import fs from 'fs';
import fse from 'fs-extra';
import fetch from 'node-fetch';
import StreamZip from 'node-stream-zip';
import path from 'path';
import progress, { Progress } from 'progress-stream';

import { ProgressBar } from './ProgressBar';

export interface DownloadFileOptions {
  url: string;
  targetDir: string;
  token?: string;
  filename: string;
  extract?: boolean;
  progressBar?: boolean;
  onstart?: () => void;
  onend?: (destPath?: string) => void;
  onerror?: (error: Error) => void;
  onprogress?: (progressData: Progress) => void;
}

export type DownloadFileProgress = Progress;

export function downloadFile(options: DownloadFileOptions) {
  const {
    url,
    targetDir,
    token = '',
    filename,
    onstart,
    onend,
    onerror,
    onprogress,
    progressBar = true
  } = options;
  const target = path.resolve(targetDir, filename);
  const bar = progressBar ? new ProgressBar(filename) : null;
  fse.ensureDirSync(targetDir);
  fetch(url, {
    method: 'GET',
    headers: {
      'PRIVATE-TOKEN': token,
      'Content-Type': 'application/octet-stream'
    }
  }).then((res: any) => {
    if (res.body) {
      const length = res.headers.get('content-length');
      /* 创建进度 */
      const str = progress({
        length: Number(length),
        time: 100
      });
      str.on('progress', (progressData: DownloadFileProgress) => {
        const data = {
          ...progressData,
          percentage: Math.round(progressData.percentage),
          speed: Math.round(progressData.speed)
        };
        if (bar) {
          bar.update(data.percentage, (data.speed / 1000 / 1000).toFixed(2));
        }
        onprogress && onprogress(data);
      });

      const fileStream = fs
        .createWriteStream(target)
        .on('ready', () => {
          onstart && onstart();
          if (bar) {
            bar.start();
          }
        })
        .on('error', (err: Error) => {
          if (bar) {
            bar.stop();
          }
          onerror && onerror(err);
        })
        .on('finish', () => {
          if (bar) {
            bar.stop();
          }
          setTimeout(() => {
            onend && onend(target);
          });
        });

      res.body?.pipe(str).pipe(fileStream);
    }
  });
}

export async function unzipFile(filePath: string, destPath: string) {
  const zip = new StreamZip.async({ file: filePath });
  await zip.extract(null, destPath);
  await zip.close();
  return filePath;
}
