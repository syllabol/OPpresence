function update() {

    const title =
        document.querySelector(
            "h1"
        )?.textContent ||
        "Movie";

    sendPresence({

        details:
            "Watching Movie",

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