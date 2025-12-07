const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('API', {
  open_dialog: () => { return ipcRenderer.invoke('open') },
  import_data: (path) => { return ipcRenderer.invoke('import', path) },
})
