const { app, BrowserWindow } = require("electron")

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 1400,
    height: 1000,
    backgroundColor: "#101114",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  win.removeMenu()
  win.loadFile("index.html")
})

app.on("window-all-closed", () => {
  app.quit()
})