const HOST =
    "wss://oppresence.onrender.com/?type=extension";

let socket;

function connect() {

    socket =
        new WebSocket(
            HOST
        );

    socket.onopen =
        () => {

            console.log(
                "OpenPresence Connected"
            );

        };

    socket.onclose =
        () => {

            setTimeout(
                connect,
                3000
            );

        };

    socket.onerror =
        () => {

            socket.close();

        };

}

connect();

chrome.runtime.onMessage.addListener(
    data => {

        if (
            socket &&
            socket.readyState ===
                WebSocket.OPEN
        ) {

            socket.send(
                JSON.stringify(
                    data
                )
            );

        }

    }
);