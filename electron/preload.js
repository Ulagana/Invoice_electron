const { contextBridge, ipcRenderer } = require("electron");

// Example: expose a file opener
contextBridge.exposeInMainWorld("electron", {
  openFile: (filePath) => ipcRenderer.send("open-file", filePath),
});

// Expose a PDF generator API
contextBridge.exposeInMainWorld("pdf", {
  generate: async (data) => {
    return await ipcRenderer.invoke("generate:pdf", data);
  },
});
