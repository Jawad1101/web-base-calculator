const { app, BrowserWindow } = require('electron');

function createWindow () {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html'); // Ye hamari GUI file hogi
}

app.whenReady().then(createWindow);

// Window band hone par app band kar dena (Windows/Linux ke liye)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});