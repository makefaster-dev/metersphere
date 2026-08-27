import configCompressPlugin from './plugin/compress';
import configVisualizerPlugin from './plugin/visualizer';
import baseConfig from './vite.config.base';
import legacy from '@vitejs/plugin-legacy';
import { mergeConfig } from 'vite';

export default mergeConfig(
  {
    mode: 'production',
    plugins: [
      configCompressPlugin('gzip'),
      configVisualizerPlugin(),
      // 兼容性配置，配合package.json中的browserslist使用
      legacy({
        targets: ['defaults', 'not IE 11'],
      }),
    ],
    build: {
      rollupOptions: {
        output: {
          // 使用函数形式，避免对象形式把 Vite 的 preload helper 打进 codeEditor 分包，
          // 导致入口静态依赖 monaco 大分包（登录页也会加载数 MB 编辑器代码）。
          manualChunks(id: string) {
            // preload helper 固定进启动必载的 vue 分包，防止被并入按需加载的大分包
            if (id.includes('vite/preload-helper')) return 'vue';
            if (/node_modules\/monaco-editor\//.test(id)) return 'codeEditor';
            if (/node_modules\/(echarts|vue-echarts|zrender)\//.test(id)) return 'chart';
            if (/node_modules\/@arco-design\/web-vue\//.test(id)) return 'arco';
            if (
              /node_modules\/(vue|vue-router|pinia|vue-i18n)\//.test(id) ||
              id.includes('node_modules/@vueuse/core/')
            ) {
              return 'vue';
            }
            return undefined;
          },
        },
      },
      chunkSizeWarningLimit: 2000,
    },
  },
  baseConfig
);
