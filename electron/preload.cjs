const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('API', {
  //--------import the data from excel file to dataBase-------------------
  open_dialog: () => { return ipcRenderer.invoke('open') },
  import_data: (path) => { return ipcRenderer.invoke('import', path) },

  //------users table API
  usersApis: (type) => ipcRenderer.invoke('users', type),
})
