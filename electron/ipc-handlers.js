// const { ipcMain, shell, app } = require("electron");

// function registerIpcHandlers() {
//   // open-file
//   ipcMain.on("open-file", (event, filePath) => {
//     shell.openPath(filePath);
//   });

//   // generate pdf
  
// }

// module.exports = { registerIpcHandlers };



// const path = require("path");
// const url = require("url");
// const { app, BrowserWindow } = require("electron");
// const { registerIpcHandlers } = require("./ipc-handlers");

// function createWindow() {
//   const win = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     webPreferences: {
//       preload: path.join(__dirname, "preload.js"),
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
//         pathname: path.join(__dirname, "../build/index.html"),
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

// public/electron/ipc-handlers.js
const { ipcMain, shell, app } = require("electron");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const fs = require("fs");
const path = require("path");

function registerIpcHandlers() {
  // Avoid double registration in dev hot-reloads
  if (ipcMain._handlersRegistered) return;
  ipcMain._handlersRegistered = true;

  ipcMain.on("open-file", (event, filePath) => {
    shell.openPath(filePath);
  });

  ipcMain.handle("generate:pdf", async (event, data) => {
    // minimal working demo
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 400]);
    const { height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    page.drawText(`Invoice: ${data?.subject || "Demo"}`, {
      x: 50,
      y: height - 50,
      size: 18,
      font,
      color: rgb(0, 0, 0),
    });
    const pdfBytes = await pdfDoc.save();

    const outPath = path.join(
      app.getPath("documents"),
      `invoice_${Date.now()}.pdf`
    );
    fs.writeFileSync(outPath, pdfBytes);
    return outPath;
  });
}

module.exports = { registerIpcHandlers };
