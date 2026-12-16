const { app, BrowserWindow, shell } = require('electron');
const path = require('path');
const HOME = 'https://sammtik-events.onrender.com/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1240, height: 840, minWidth: 380, minHeight: 600,
    title: 'SAMMTIK EVENTS', backgroundColor: '#0c1572', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true }
  });
  const ua = win.webContents.getUserAgent() + ' SammtikApp/1.0';
  win.loadURL(HOME, { userAgent: ua });
  const internal = url => url.startsWith(HOME) || url.startsWith('data:') || url.startsWith('blob:');
  win.webContents.setWindowOpenHandler(({ url }) => { if (!internal(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!internal(url)) { e.preventDefault(); shell.openExternal(url); } });
  win.webContents.on('did-fail-load', () => {
    win.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent('<body style="font-family:sans-serif;background:#0c1572;color:#fff;text-align:center;padding:60px"><h2>Pas de connexion</h2><p>Vérifiez votre connexion Internet puis relancez SAMMTIK EVENTS.</p></body>'));
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
