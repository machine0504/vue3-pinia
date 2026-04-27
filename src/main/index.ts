import electron from 'electron'
const { app, BrowserWindow, ipcMain } = electron
import path from 'path'
import { release } from 'os'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 禁用沙箱以解决某些环境下的启动问题
app.commandLine.appendSwitch('no-sandbox')
// 忽略证书错误
app.commandLine.appendSwitch('ignore-certificate-errors')

// 禁用 Windows 安全警告（可选）
if (release().startsWith('6.1')) app.disableHardwareAcceleration()

// 设置应用名称（避免与其他 Electron 应用冲突）
app.name = 'my-vue3-project-dev'

// 防止多实例运行（可选）
//@ts-ignore
// if (!app.requestSingleInstanceLock()) app.quit()

// 全局窗口实例（避免被 GC 回收）
let win: InstanceType<typeof BrowserWindow> | null = null

// 创建应用窗口
const createWindow = () => {
  win = new BrowserWindow({
    title: 'Main window',
    width: 1200, // 窗口宽度
    height: 800, // 窗口高度
    minWidth: 800,
    minHeight: 600,
    // 窗口样式配置
    frame: true, // 是否显示系统边框（false 为无边框）
    resizable: true, // 是否可调整大小
    // 渲染进程预加载脚本（可选，用于主进程-渲染进程通信）
    webPreferences: {
      nodeIntegration: true, // 渲染进程启用 Node.js API（开发方便，生产可关闭）
      // @ts-ignore 关闭上下文隔离（配合 nodeIntegration）
      contextIsolation: false,
      webSecurity: false, // 禁用跨域安全策略（开发时解决跨域，生产可开启）
      // 预加载脚本路径（生产/开发区分）
      // preload: path.join(__dirname, '../preload/index.js'),
    },
  })

  // 加载页面（开发/生产环境区分）
  if (process.env.VITE_DEV_SERVER_URL) {
    // 开发环境：加载 Vite Dev Server
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
    // 开启开发者工具（开发环境）
    // win.webContents.openDevTools()
  } else {
    // 生产环境：加载 Vite 打包后的静态文件
    win.loadFile(path.join(__dirname, '../../dist/index.html'))
  }

  // 窗口关闭事件
  win.on('closed', () => {
    win = null
  })

  // 窗口最大化/还原
  win.on('maximize', () => {
    win?.webContents.send('window-maximized')
  })
  win.on('unmaximize', () => {
    win?.webContents.send('window-unmaximized')
  })
}

// Electron 应用生命周期
app.on('ready', () => {
  console.log('Electron app is ready')
  createWindow()
})

// 所有窗口关闭时退出应用（Mac 除外）
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

// Mac 点击 Dock 图标时重新创建窗口
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

// 主进程-渲染进程通信示例（可选）
ipcMain.on('get-app-path', (event) => {
  return app.getAppPath()
})
