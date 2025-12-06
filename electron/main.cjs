const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('node:path');


function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 900,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
    }
  })

  win.loadURL('http://localhost:5173/')
}


const openDialog = async () => {
  console.log('test')
  const filePath = await dialog.showOpenDialog({ properties: ["openFile"] }).then(
    ({ cancled, path }) => !cancled && path
  )

  return filePath
}

app.whenReady().then(() => {
  createWindow();

  //handel open dialog call
  ipcMain.handle('open', openDialog);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
