function update() {

    const title =
        document.querySelector(
            "h1"
        )?.textContent ||
        "Anime";

    sendPresence({

        details:
            "Watching Anime",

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