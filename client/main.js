const { app, BrowserWindow } = require("electron");

const createServer = require("./websocket");

function createWindow() {
    const win = new BrowserWindow({
        width: 900,
        height: 600
    });

    win.loadFile("src/index.html");
}

app.whenReady().then(() => {
    createWindow();
    createServer();
});