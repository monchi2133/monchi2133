// Steam版ラッパー（Electron）。index.html をそのまま読み込む。
// UserAgent に "Electron" が入るため、ゲーム側は自動で「広告なし」モードになる。
const { app, BrowserWindow } = require('electron');
const path = require('path');

let steam = null;
try {
  // Steamworks App ID を取得後に差し替える（開発中は 480 = Spacewar テスト用）
  steam = require('steamworks.js').init(480);
} catch (e) {
  console.warn('Steamworks 未接続（Steamクライアント外で起動）', e.message);
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, backgroundColor: '#140f1c',
    autoHideMenuBar: true, webPreferences: { contextIsolation: true }
  });
  const packaged = path.join(process.resourcesPath || '', 'game', 'index.html');
  const dev = path.join(__dirname, '..', 'index.html');
  win.loadFile(app.isPackaged ? packaged : dev);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
// 課金: Steam は ISteamMicroTxn（Steamウォレット決済）を使う。
// サーバー側で InitTxn → ユーザー承認 → FinalizeTxn の流れ。preload 経由で Platform.purchase に接続する。
