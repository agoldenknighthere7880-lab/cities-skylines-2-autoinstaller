const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 700,
    height: 520,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMain.handle('select-directory', async (_, options) => {
  const result = await dialog.showOpenDialog({
    properties: ['openDirectory'],
    ...options
  });
  if (result.canceled) {
    return null;
  }
  return result.filePaths[0];
});

ipcMain.handle('resolve-steam-game-path', async (_, steamFolder) => {
  const candidate = path.join(steamFolder, 'steamapps', 'common', 'Cities Skylines 2');
  if (folderExists(candidate)) {
    return candidate;
  }
  throw new Error('Cities Skylines 2 was not found in the selected Steam library folder.');
});

ipcMain.handle('copy-assets', async (_, { sourceFolder, targetFolder }) => {
  if (!sourceFolder || !targetFolder) {
    throw new Error('Please select both an asset source folder and a CS2 installation folder.');
  }

  if (!folderExists(sourceFolder)) {
    throw new Error('The selected asset source folder does not exist.');
  }

  if (!folderExists(targetFolder)) {
    throw new Error('The selected CS2 installation folder does not exist.');
  }

  await copyDirectory(sourceFolder, targetFolder);
  return 'Assets installed successfully.';
});

function folderExists(folderPath) {
  try {
    return fs.existsSync(folderPath) && fs.statSync(folderPath).isDirectory();
  } catch (error) {
    return false;
  }
}

async function copyDirectory(source, target) {
  await fsp.mkdir(target, { recursive: true });
  const entries = await fsp.readdir(source, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(source, entry.name);
    const targetPath = path.join(target, entry.name);

    if (entry.isDirectory()) {
      await copyDirectory(sourcePath, targetPath);
    } else if (entry.isSymbolicLink()) {
      const symlink = await fsp.readlink(sourcePath);
      await fsp.symlink(symlink, targetPath);
    } else {
      await fsp.copyFile(sourcePath, targetPath);
    }
  }
}
