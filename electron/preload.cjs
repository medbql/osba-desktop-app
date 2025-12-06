const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  open_dialog: () => { return ipcRenderer.invoke('open') }
})
