const { app, BrowserWindow, dialog } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const os = require("os");

let backendProcess;

// 🔍 Get Local IP
function getLocalIP() {
  const nets = os.networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === "IPv4" && !net.internal) {
        return net.address;
      }
    }
  }
  return "localhost";
}

function createWindow() {
  const ip = getLocalIP();
  const isDev = !app.isPackaged;

  const backendPath = isDev
    ? path.join(__dirname, "backend/index.js")
    : path.join(process.resourcesPath, "app.asar.unpacked/backend/index.js");

  console.log("🚀 Starting Backend...");

  backendProcess = spawn("node", [backendPath]);

  backendProcess.stdout.on("data", (data) => {
    console.log(`Backend: ${data}`);
  });

  backendProcess.stderr.on("data", (data) => {
    console.error(`Backend Error: ${data}`);
  });

  // 🖥️ Create Window
  const win = new BrowserWindow({
    width: 1200,
    height: 800
  });

  // Wait 2 sec then load UI
  setTimeout(() => {
    win.loadURL("http://localhost:5000");
  }, 2000);

  win.webContents.openDevTools();

  dialog.showMessageBox({
    message: `✅ Server Started!\n\nStudents connect to:\nhttp://${ip}:5000`
  });
}

// 🚀 Start app
app.whenReady().then(createWindow);

// 🛑 Clean exit
app.on("window-all-closed", () => {
  if (backendProcess) backendProcess.kill();
  app.quit();
});