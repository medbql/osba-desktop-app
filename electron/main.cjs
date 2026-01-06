const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('node:path');
const Excel = require('exceljs');
const { Personnes } = require('./models/db.cjs');
const { console } = require('node:inspector');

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

const usersTable = async (_, type, data) => {
  let response;
  try {
    switch (type) {
      case 'All':
        const UsersData = await Personnes.All();
        response = { UsersData }
        break;
      case 'Insert':
        const res = await Personnes.Insert(data);
        if (res.status === 201) {

          response = await Personnes.Row(data.CIN)
        }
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
    return true;
  }
}
const saveDialog = async () => {
  const path = await dialog.showSaveDialog({
    title: 'save',
    defaultPath: 'salaires.xlsx'
  }).then(
    ({ canceled, filePath }) => !canceled && filePath
  )
  return path;
}


const exportFile = async (_, path, data) => {

  const usersData = await Personnes.All();
  usersData.forEach((element, key) => {
    if (element.id === data[key].user_id) {
      usersData[key].salaire = data[key].salaire
    }
  });
  const total = usersData.reduce((previous, current) => {
    return previous + parseInt(current.salaire)
  }, 0)

  const workBook = new Excel.Workbook();
  const workSheet = workBook.addWorksheet('users');

  const headerRow = workSheet.addRow(['NOMBRE', 'NOM', 'PRENOM', 'CIN', 'RIB', 'SALAIRE']);
  // Style the header row
  headerRow.font = { size: 14, bold: true };
  headerRow.eachCell((cell, cellNumber) => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFFFA500' }
    };

  })
  // Set column widths
  workSheet.columns = [
    { key: 'nom', width: 20 },
    { key: 'nom', width: 20 },
    { key: 'prenom', width: 20 },
    { key: 'cin', width: 15 },
    { key: 'rib', width: 30 },  // RIB column wider
    { key: 'salaire', width: 15 }
  ];
  usersData.forEach((element, idx) => {
    delete element.id
    workSheet.addRow([idx + 1].concat(Object.values(element)))
  });

  workSheet.addRow(['', '', '', '', '', total])


  await workBook.xlsx.writeFile(path)
}


app.whenReady().then(() => {
  createWindow();

  //handel open dialog call
  ipcMain.handle('open', openDialog);

  //save the data in to dataBase from xlsx
  ipcMain.handle('import', saveData)

  //handel request to users table
  ipcMain.handle('users', usersTable)


  ipcMain.handle('save', saveDialog);

  ipcMain.handle('export', exportFile)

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
