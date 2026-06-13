function update() {

    const platformName =
        location.hostname.includes("youtube") ? "YouTube" :
        location.hostname.includes("roblox") ? "Roblox" :
        location.hostname.includes("cineby") ? "Cineby" :
        "OpenPresence";

    const video =
        document.querySelector(
            "video"
        );

    const title =
        document.querySelector(
            "h1.ytd-watch-metadata"
        )?.textContent?.trim() ||

        document.title
            .replace(
                " - YouTube",
                ""
            )
            .trim();

    if (!title) return;

    const payload = {

        details:
            platformName,

        state:
            title,

        largeImageKey:
            platformName.toLowerCase(),

        largeImageText:
            title,

        buttons: [
            {
                label:
                    "Watch Video",
                url:
                    location.href
            }
        ]

    };

    if (video) {

        bindVideo(
            video,
            update
        );

        if (
            !video.paused
        ) {

            payload.startTimestamp =
                Date.now() -
                (
                    video.currentTime *
                    1000
                );

            payload.endTimestamp =
                Date.now() +
                (
                    (
                        video.duration -
                        video.currentTime
                    ) *
                    1000
                );

        }
        else {

            payload.smallImageKey =
                "pause";

            payload.smallImageText =
                "Paused";

        }

    }

    sendPresence(
        payload
    );

}

watchUrl(update);

setTimeout(
    update,
    1500
);

update();