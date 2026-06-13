const WebSocket = require("ws");
const rpc = require("./rpc");

function createServer() {
    const wss = new WebSocket.Server({
        port: 3030
    });

    console.log("WebSocket running");

    wss.on("connection", socket => {
        console.log("Browser connected");

        socket.on("message", async message => {

    const data =
        JSON.parse(message);

    if (
        data.state === ""
    ) {
        delete data.state;
    }

    await rpc.setActivity(
        data
    );

    });
    });
}

module.exports = createServer;