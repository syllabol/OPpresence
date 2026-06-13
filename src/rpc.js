const RPC =
    require("discord-rpc");

const WebSocket =
    require("ws");

const CLIENT_ID =
    "1514998153995354142";

RPC.register(
    CLIENT_ID
);

const rpc =
    new RPC.Client({
        transport: "ipc"
    });

let ready =
    false;

const platformName =
    location.hostname.includes("youtube") ? "YouTube" :
    location.hostname.includes("roblox") ? "Roblox" :
    location.hostname.includes("cineby") ? "Cineby" :
    "OpenPresence";

sendPresence({
    details: platformName,
    state: title,
    largeImageKey: platformName.toLowerCase(),
    largeImageText: platformName
});

rpc.on(
    "ready",
    () => {

        console.log(
            "Discord Connected"
        );

        ready = true;

        connect();

    }
);

rpc.login({
    clientId:
        CLIENT_ID
});

function connect() {

    const ws =
        new WebSocket(
            "wss://oppresence.onrender.com/?type=rpc"
        );

    ws.on(
        "open",
        () => {

            console.log(
                "Connected to OpenPresence"
            );

        }
    );

    ws.on(
        "message",
        async msg => {

            if (!ready)
                return;

            try {

                const data =
                    JSON.parse(
                        msg.toString()
                    );

                const activity =
                    {};

                if (
                    data.details
                ) {

                    activity.details =
                        data.details;

                }

                if (
                    data.state &&
                    data.state.trim()
                ) {

                    activity.state =
                        data.state;

                }

                activity.largeImageKey =
                    data.largeImageKey ||
                    "logo";

                activity.largeImageText =
                    data.largeImageText ||
                    activity.state ||
                    activity.details;

                if (
                    data.smallImageKey
                ) {

                    activity.smallImageKey =
                        data.smallImageKey;

                }

                if (
                    data.smallImageText
                ) {

                    activity.smallImageText =
                        data.smallImageText;

                }

                if (
                    data.startTimestamp
                ) {

                    activity.startTimestamp =
                        new Date(
                            data.startTimestamp
                        );

                }

                if (
                    data.endTimestamp
                ) {

                    activity.endTimestamp =
                        new Date(
                            data.endTimestamp
                        );

                }

                if (
                    data.buttons
                ) {

                    activity.buttons =
                        data.buttons;

                }

                await rpc.setActivity(
                    activity
                );

            }
            catch (err) {

                console.error(
                    err
                );

            }

        }
    );

    ws.on(
        "close",
        () => {

            setTimeout(
                connect,
                5000
            );

        }
    );

}