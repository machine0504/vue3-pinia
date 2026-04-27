
//打包优化
//减小打包体积：拆分大 chunk、压缩资源、移除无用代码（Tree Shaking）；
//提升构建速度：缓存构建产物、预构建依赖、多线程处理；
//优化加载性能：CDN 引入第三方库、Gzip 压缩、资源预加载；
//降低打包警告：调整 chunk 大小阈值、规范输出目录。
// vite.config.ts
import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
// 导入 Electron 插件
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'
// 1. 导入 Element Plus 按需加载插件
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
// 按需引入优化插件
import viteCompression from 'vite-plugin-compression' // Gzip/Brotli 压缩
import { visualizer } from 'rollup-plugin-visualizer' // 打包体积分析
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer' // 图片压缩
import esbuild from 'rollup-plugin-esbuild' // 更快的代码压缩
import { createHtmlPlugin } from 'vite-plugin-html' // HTML 优化（注入CDN、环境变量）

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量（区分开发/生产）
  const env = loadEnv(mode, process.cwd())
  const isProd = mode === 'production'

  return {

    // 基础配置
    plugins: [
      vue(),
            // 2. 配置自动导入 Element Plus API（如 ElMessage、ElMessageBox）
      AutoImport({
        // 自动导入 Vue/Element Plus 的 API
        imports: ['vue', 'vue-router', 'pinia'],
        // 配置 Element Plus 解析器
        resolvers: [
          ElementPlusResolver({
            // 自动导入 Element Plus 样式（可选：'css' 或 'scss'）
            importStyle: 'css' // 推荐用 css，scss 需要额外配置
          })
        ],
        // 生成 TS 类型声明文件（解决类型提示问题）
        dts: path.resolve(__dirname, 'src/types/auto-imports.d.ts'),
        // 自动导入的目录（可选）
        dirs: ['src/composables', 'src/store']
      }),
      // 3. 配置自动导入 Element Plus 组件
      Components({
        resolvers: [
          ElementPlusResolver({
            importStyle: 'css' // 同步导入组件样式
          })
        ],
        // 生成 TS 类型声明文件（组件类型提示）
        dts: path.resolve(__dirname, 'src/types/components.d.ts'),
        // 要扫描的组件目录
        dirs: ['src/components']
      }),
      // 1. HTML 优化：注入CDN、环境变量
      createHtmlPlugin({
        minify: isProd, // 生产环境压缩HTML
        inject: {
          data: {
            // 注入环境变量到HTML（比如标题）
            title: env.VITE_APP_TITLE || 'Vue3 + Vite',
            // CDN 链接（生产环境使用）
            cdn: isProd ? {
              css: [
                // 示例：Element Plus CDN CSS（按需添加）
                'https://unpkg.com/element-plus/dist/index.css'
              ],
              js: [
                // Vue3 CDN（替换本地依赖）
                'https://unpkg.com/vue@3.4.21/dist/vue.global.prod.js',
                // Vue Router CDN
                'https://unpkg.com/vue-router@4.3.0/dist/vue-router.global.prod.js',
                // Pinia CDN
                'https://unpkg.com/pinia@2.1.7/dist/pinia.global.prod.js',
                // Axios CDN
                'https://unpkg.com/axios@1.6.8/dist/axios.min.js'
              ]
            } : {}
          }
        }
      }),
      // 2. Gzip 压缩（生产环境开启）
      isProd && viteCompression({
        algorithm: 'gzip', // 压缩算法：gzip/brotliCompress
        threshold: 10240, // 文件大于10KB才压缩
        deleteOriginFile: false, // 不删除源文件
        ext: '.gz' // 压缩后缀
      }),
      // 可选：Brotli 压缩（比Gzip更优，需服务器支持）
      isProd && viteCompression({
        algorithm: 'brotliCompress',
        threshold: 10240,
        ext: '.br'
      }),
      // 3. 图片压缩（生产环境开启）
      isProd && ViteImageOptimizer({
        png: { quality: 80 },
        jpeg: { quality: 80 },
        jpg: { quality: 80 },
        webp: { quality: 80 },
        svg: {
          multipass: true,
          plugins: [
            {
              name: 'preset-default',
              params: {
                overrides: {
                  // cleanupNumericValues: false, // 已弃用或移除
                },
                cleanupIDs: {
                  minify: false,
                  remove: false,
                },
                convertPathData: false,
              },
            },
            'sortAttrs',
            {
              name: 'addAttributesToSVGElement',
              params: {
                attributes: [{ xmlns: 'http://www.w3.org/2000/svg' }],
              },
            },
          ],
        },
      }),
      // 4. 打包体积分析（执行 build 后生成 stats.html）
      isProd && visualizer({
        filename: './dist/stats.html',
        open: true // 自动打开分析页面
      }),
      // 5. 更快的代码压缩（替代 terser）
      esbuild({
        minify: true,
        target: 'esnext'
      }),
            // Electron 主进程编译配置
      electron([
        {
          // 主进程入口文件
          entry: path.join(__dirname, 'src/main/index.ts'),
          // 主进程编译配置
          onstart(options) {
            // 启动 Electron 应用（开发环境），并传入参数
            options.startup(['.', '--no-sandbox'])
          },
          vite: {
              build: {
                outDir: 'dist/main',
                rollupOptions: {
                  external: ['electron'],
                },
              },
            },
        },
        // 可选：预加载脚本编译（若有）
        // {
        //   entry: 'src/preload/index.ts',
        //   onstart(options) {
        //     // 预加载脚本修改后重启 Electron
        //     options.reload()
        //   },
        // },
      ]),
      // Electron 渲染进程适配
      renderer({
        // 渲染进程启用 Node.js API（开发环境）
        // nodeIntegration 已废弃，改用 nodeIntegrationInWorker 或直接移除
        // 如需启用 Node.js API，请使用 preload 脚本注入
      }),
    ].filter(Boolean), // 过滤掉非生产环境的插件

    // 路径别名（保持原有配置）
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src/renderer')
      }
    },
    // 基础路径：Electron 打包后需设为相对路径
    base: './',
    // 渲染进程入口（原 src 迁移到 renderer）
    root: '.',
    // 构建优化核心配置
    build: {
      // 1. 基础配置
      target: 'esnext', // 兼容现代浏览器（减少polyfill）
      outDir: 'dist', // 输出目录
      assetsDir: 'assets', // 静态资源目录
      emptyOutDir: true, // 打包前清空输出目录
      sourcemap: isProd ? false : 'inline', // 生产环境关闭sourcemap（减小体积）
      chunkSizeWarningLimit: 1000, // 调整chunk警告阈值（默认500KB）

      // 2. 代码压缩（生产环境优化）
      minify: isProd ? 'terser' : 'esbuild', // terser 压缩更彻底（支持移除console）
      terserOptions: {
        compress: {
          drop_console: isProd, // 生产环境移除console
          drop_debugger: isProd, // 生产环境移除debugger
          pure_funcs: ['console.log', 'console.warn'] // 移除指定函数
        }
      },

      // 3. Rollup 分包策略（核心：拆分大chunk）
      rollupOptions: {
        // 外部化CDN依赖（不打包到本地）
        external: isProd ? [
          'vue',
          'vue-router',
          'pinia',
          'axios'
        ] : [],
        // 输出配置
        output: {
          // 静态资源命名：哈希+名称（避免缓存问题）
          assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
          // JS chunk 命名：按模块拆分
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          // 手动拆分chunk：将第三方依赖打包到vendor，公共代码打包到common
          manualChunks(id) {
            // 第三方依赖（node_modules）拆分到vendor
            if (id.includes('node_modules')) {
              return 'vendor'
            }
            // 公共组件/工具类拆分到common
            if (id.includes('src/components/common') || id.includes('src/utils')) {
              return 'common'
            }
            // Pinia/路由拆分到单独chunk
            if (id.includes('src/store')) {
              return 'store'
            }
            if (id.includes('src/router')) {
              return 'router'
            }
          }
        }
      },

      // 4. 启用CSS代码拆分（每个组件CSS单独打包）
      cssCodeSplit: true,
      // 生产环境提取CSS到单独文件（默认开启）
      cssTarget: 'chrome61', // 兼容CSS变量
    },

    // 构建速度优化：依赖预构建
    optimizeDeps: {
      include: [
        'vue',
        'vue-router',
        'pinia',
        'axios'
      ], // 预构建常用依赖
      exclude: [], // 排除不需要预构建的依赖
      cacheDir: path.resolve(__dirname, 'node_modules/.vite/deps'), // 缓存目录
    },

    // 缓存优化：开启构建缓存（默认开启，指定目录）
    cacheDir: path.resolve(__dirname, 'node_modules/.vite'),

    // 服务器配置（开发环境）
    server: {
      // 开发服务器端口（Electron 会连接此端口）
      port: 5173,
      host: '0.0.0.0',
      open: false, // 不自动打开浏览器（Electron 会创建窗口
    }
  }
})
