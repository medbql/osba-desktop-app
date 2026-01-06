const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('API', {
  //--------import the data from excel file to dataBase-------------------
  open_dialog: () => { return ipcRenderer.invoke('open') },
  import_data: (path) => { return ipcRenderer.invoke('import', path) },

  //
  save_dialog: () => { return ipcRenderer.invoke('save') },
  export_data: (path, data) => { return ipcRenderer.invoke('export', path, data) },
  //------users table API
  usersApis: (type, data) => ipcRenderer.invoke('users', type, data || ''),
})
