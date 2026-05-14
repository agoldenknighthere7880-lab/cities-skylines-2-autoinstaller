const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  selectDirectory: (options) => ipcRenderer.invoke('select-directory', options),
  resolveSteamGamePath: (steamFolder) => ipcRenderer.invoke('resolve-steam-game-path', steamFolder),
  copyAssets: (paths) => ipcRenderer.invoke('copy-assets', paths)
});
