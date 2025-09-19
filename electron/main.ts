import { app, BrowserWindow } from "electron";
import path from "path";

const isDev = !app.isPackaged; // true when running "npm run dev"

let mainWindow: BrowserWindow | null = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"), // optional
    },
  });

  if (isDev) {
    mainWindow.loadURL("http://localhost:5433"); // Vite dev server
    // mainWindow.webContents.openDevTools(); // auto open devtools in dev
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html")); // built files
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
