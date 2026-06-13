function sendPresence(data) {

    try {

        chrome.runtime.sendMessage(
            data
        );

    }
    catch {}

}

function bindVideo(
    video,
    callback
) {

    if (
        !video ||
        video.__bound
    ) {
        return;
    }

    video.__bound =
        true;

    [
        "play",
        "pause",
        "seeked",
        "ended"
    ].forEach(
        event => {

            video.addEventListener(
                event,
                callback
            );

        }
    );

}

function watchUrl(
    callback
) {

    let last =
        location.href;

    setInterval(
        () => {

            if (
                location.href !==
                last
            ) {

                last =
                    location.href;

                callback();

            }

        },
        1000
    );

}