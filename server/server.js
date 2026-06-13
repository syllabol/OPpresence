const WebSocket = require("ws");

const PORT =
    process.env.PORT || 10000;

const wss =
    new WebSocket.Server({
        port: PORT
    });

const rpcClients =
    new Set();

const extensionClients =
    new Set();

wss.on(
    "connection",
    (ws, req) => {

        const url =
            new URL(
                req.url,
                "http://localhost"
            );

        const type =
            url.searchParams.get(
                "type"
            );

        if (
            type === "rpc"
        ) {

            rpcClients.add(ws);

        }

        if (
            type ===
            "extension"
        ) {

            extensionClients.add(
                ws
            );

        }

        ws.on(
            "message",
            message => {

                if (
                    type ===
                    "extension"
                ) {

                    for (
                        const client
                        of rpcClients
                    ) {

                        if (
                            client.readyState ===
                            WebSocket.OPEN
                        ) {

                            client.send(
                                message.toString()
                            );

                        }

                    }

                }

            }
        );

        ws.on(
            "close",
            () => {

                rpcClients.delete(
                    ws
                );

                extensionClients.delete(
                    ws
                );

            }
        );

    }
);

console.log(
    "OpenPresence Cloud Running"
);