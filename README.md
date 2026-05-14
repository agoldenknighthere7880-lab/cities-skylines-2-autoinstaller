# Cities Skylines 2 AutoInstaller

A simple Windows GUI app that copies Cities Skylines 2 asset files from a source folder into the Cities Skylines 2 installation folder.

## Setup

1. Open a terminal in `c:\user01\documents\cs2 autoinstaller`
2. Run `npm install`
3. Run `npm start`

## Build a Windows installer

1. Run `npm run dist`
2. The packaged app will be created in the `dist` folder.
3. Use the generated `Cities Skylines 2 AutoInstaller-Setup-0.1.0.exe` installer or the portable executable.

## Usage

1. Click **Choose Source** and select the folder containing your Cities Skylines 2 asset files.
2. Use the **App theme** dropdown to choose Dark, Light, or Sunset appearance.
3. Optionally click **Choose Steam Folder** and select your Steam root folder. The app will attempt to auto-locate `steamapps/common/Cities Skylines 2`.
4. If needed, click **Choose Cities Skylines 2 Folder** and select the root Cities Skylines 2 installation directory manually.
5. Click **Install Assets**.

> The app copies the full source folder contents into the selected Cities Skylines 2 folder, preserving subfolder structure.

## Legal Disclaimer

This application is intended only for the legal use of installing Cities Skylines 2 asset files into the correct game folder. It should not be used for any other purpose or outside of its intended use.

## Author / Contact

Created by **agoldensoul**. For questions or support, contact on Discord at **agoldensoul**.
