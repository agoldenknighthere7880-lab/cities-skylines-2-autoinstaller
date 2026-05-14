const sourcePathEl = document.getElementById('sourcePath');
const steamPathEl = document.getElementById('steamPath');
const targetPathEl = document.getElementById('targetPath');
const themeSelect = document.getElementById('themeSelect');
const selectSourceBtn = document.getElementById('selectSource');
const selectSteamBtn = document.getElementById('selectSteam');
const selectTargetBtn = document.getElementById('selectTarget');
const installBtn = document.getElementById('installBtn');
const statusEl = document.getElementById('status');

let sourceFolder = null;
let steamFolder = null;
let targetFolder = null;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

applyTheme('dark');

themeSelect.addEventListener('change', (event) => {
  applyTheme(event.target.value);
});

selectSourceBtn.addEventListener('click', async () => {
  const folder = await window.api.selectDirectory({ title: 'Select Cities Skylines 2 asset source folder' });
  if (folder) {
    sourceFolder = folder;
    sourcePathEl.textContent = folder;
    statusEl.textContent = 'Source folder selected.';
  }
});

selectSteamBtn.addEventListener('click', async () => {
  const folder = await window.api.selectDirectory({ title: 'Select Steam library folder' });
  if (folder) {
    steamFolder = folder;
    steamPathEl.textContent = folder;
    statusEl.textContent = 'Steam folder selected, locating Cities Skylines 2 install...';

    try {
      const gamePath = await window.api.resolveSteamGamePath(folder);
      targetFolder = gamePath;
      targetPathEl.textContent = gamePath;
      statusEl.textContent = 'Cities Skylines 2 install located automatically.';
    } catch (error) {
      statusEl.textContent = `Error: ${error.message}`;
      targetPathEl.textContent = 'No folder selected';
      targetFolder = null;
    }
  }
});

selectTargetBtn.addEventListener('click', async () => {
  const folder = await window.api.selectDirectory({ title: 'Select Cities Skylines 2 installation folder' });
  if (folder) {
    targetFolder = folder;
    targetPathEl.textContent = folder;
    statusEl.textContent = 'Cities Skylines 2 installation folder selected.';
  }
});

installBtn.addEventListener('click', async () => {
  if (!sourceFolder || !targetFolder) {
    statusEl.textContent = 'Select both the asset source folder and the Cities Skylines 2 installation folder first.';
    return;
  }

  installBtn.disabled = true;
  statusEl.textContent = 'Installing assets... please wait.';

  try {
    const result = await window.api.copyAssets({ sourceFolder, targetFolder });
    statusEl.textContent = result;
  } catch (error) {
    statusEl.textContent = `Error: ${error.message}`;
  } finally {
    installBtn.disabled = false;
  }
});
