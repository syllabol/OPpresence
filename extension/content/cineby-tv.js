function update() {

    const title =
        document.querySelector(
            "h1"
        )?.textContent ||
        "TV Show";

    sendPresence({

        details:
            "Watching TV Show",

        state:
            title,

        largeImageKey:
            "cineby",

        largeImageText:
            `Watching ${title}`,

        buttons: [
            {
                label:
                    "Watch",
                url:
                    location.href
            }
        ]

    });

}

watchUrl(update);
update();