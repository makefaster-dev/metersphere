/**
 * 构建时把默认登录横幅图注入 index.html 的骨架脚本（data URI），
 * 让未登录访客的 LCP 图片直接随文档绘制，无需额外请求。
 */
import { readFileSync } from 'fs';
import { resolve } from 'path';
import type { Plugin } from 'vite';

const PLACEHOLDER = '__LOGIN_BANNER_DATA_URI__';

export default function inlineLoginBannerPlugin(): Plugin {
  return {
    name: 'inline-login-banner',
    transformIndexHtml(html: string) {
      if (!html.includes(PLACEHOLDER)) {
        return html;
      }
      const file = resolve(process.cwd(), 'public/images/login-banner.jpg');
      const dataUri = `data:image/jpeg;base64,${readFileSync(file).toString('base64')}`;
      return html.replace(PLACEHOLDER, dataUri);
    },
  };
}
