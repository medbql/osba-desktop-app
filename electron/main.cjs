const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('node:path');
const Excel = require('exceljs');
const { Personnes } = require('./models/db.cjs')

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

const usersTable = async (_, type) => {
  let response;
  try {
    switch (type) {
      case 'All':
        const data = await Personnes.All();
        response = { data }
        break;

      default:
        break;
    }
  } catch (error) {
    response = error;
  } finally {
    return response;
  }
}

const openDialog = async () => {
  const filePath = await dialog.showOpenDialog({ properties: ["openFile"] }).then(
    ({ canceled, filePaths }) => !canceled && filePaths
  )
  return filePath;
}

const saveData = async (_, path) => {
  const workBook = new Excel.Workbook();
  await workBook.xlsx.readFile(path);
  const workSheet = workBook.getWorksheet(1);
  const data = [];
  const keys = ['NOM', 'PRENOM', 'CIN', 'RIB'];

  workSheet.eachRow({ includeEmpty: false }, (row, rowNumber) => {
    if (rowNumber !== 1) {
      data.push({
        [keys[0]]: row.values[1],
        [keys[1]]: row.values[2],
        [keys[2]]: row.values[3],
        [keys[3]]: row.values[4],
      })
    }
  })

  if (data.length > 0) {
    Personnes.Insert(data);
  }


}

app.whenReady().then(() => {
  createWindow();

  //handel open dialog call
  ipcMain.handle('open', openDialog);

  //save the data in to dataBase from xlsx
  ipcMain.handle('import', saveData)

  //handel request to users table
  ipcMain.handle('users', usersTable)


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
