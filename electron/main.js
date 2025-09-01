// const path = require("path");
// const url = require("url");
// const { app, BrowserWindow, ipcMain, shell } = require("electron");
// const { generateInvoicePDF } = require('./utils/pdfGenerator');



// function createWindow() {
//   const win = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     webPreferences: {
//       preload: path.join(__dirname, "preload.js"),
//     },
//   });

//   if (process.env.ELECTRON_START_URL) {
//     // Development: load CRA dev server
//     win.loadURL(process.env.ELECTRON_START_URL);
//     win.webContents.openDevTools();
//   } else {
//     // Production: load React build
//     win.loadURL(
//       url.format({
//         pathname: path.join(__dirname, "../build/index.html"),
//         protocol: "file:",
//         slashes: true,
//       })
//     );
//   }
// }

// app.whenReady().then(createWindow);

// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") app.quit();
// });

// ipcMain.on("open-file", (event, filePath) => {
//   shell.openPath(filePath);
// });

// ipcMain.handle('generate:pdf', async (event, data) => {
//     try {
//       const pdfBytes = await generateInvoicePDF(data);
//       return pdfBytes;
//     } catch (error) {
//       console.error('PDF generation error:', error);
//       throw error;
//     }
//   });



// const path = require("path");
// const url = require("url");
// const { app, BrowserWindow } = require("electron");
// const { registerIpcHandlers } = require("./ipc-handlers");

// function createWindow() {
//   const mainWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     webPreferences: {
//       nodeIntegration: true,
//       contextIsolation: false,
//     },
//   });

//   console.log("🚀 Electron main process started");

//   if (process.env.ELECTRON_START_URL) {
//     win.loadURL(process.env.ELECTRON_START_URL)
//       .then(() => console.log("✅ Loaded React dev server in Electron"))
//       .catch(err => console.error("❌ Failed to load React dev server:", err));

//     win.webContents.openDevTools();
//   } else {
//     win.loadURL(
//       url.format({
//         pathname: path.join(__dirname, "../../build/index.html"),
//         protocol: "file:",
//         slashes: true,
//       })
//     )
//     .then(() => console.log("✅ Loaded production React build"))
//     .catch(err => console.error("❌ Failed to load production React build:", err));
//   }
// }

// app.whenReady().then(() => {
//   createWindow();
//   registerIpcHandlers();   // ✅ Register all IPC handlers in one place
// });

// app.on("window-all-closed", () => {
//   if (process.platform !== "darwin") app.quit();
// });



// public/electron/main.js

const path = require("path");
const url = require("url");
const { app, BrowserWindow, shell } = require("electron");
const { registerIpcHandlers } = require("./ipc-handlers");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });

  console.log("🚀 Electron main process started");

  const isDev = !!process.env.ELECTRON_START_URL;

  if (isDev) {
    mainWindow
      .loadURL(process.env.ELECTRON_START_URL)
      .then(() => mainWindow.webContents.openDevTools())
      .catch((err) =>
        console.error("❌ Failed to load React dev server:", err)
      );
  } else {
    const indexPath = url.format({
      // main.js is in public/electron → build is at ../../build
      // pathname: path.join(__dirname, "../../build/index.html"),local path
      pathname: path.join(__dirname, "../../build/index.html"),
      protocol: "file:",
      slashes: true,
    });
    mainWindow.loadURL(indexPath);

    mainWindow
      .loadURL(indexPath)
      .catch((err) =>
        console.error("❌ Failed to load production React build:", err)
      );
  }

  mainWindow.on("closed", () => (mainWindow = null));
}

app.whenReady().then(() => {
  createWindow();
  // Register all IPC handlers once
  registerIpcHandlers();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (mainWindow === null) createWindow();
});
