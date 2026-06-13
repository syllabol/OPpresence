function update() {

    const title =
        document.querySelector(
            "h1"
        )?.textContent?.trim() ||

        document.title
            .replace(
                " - Roblox",
                ""
            )
            .trim();

    if (!title) return;

    function updatePresence(location, title) {

    const platformName =
        location.hostname.includes("roblox") ? "Roblox" :
        "OpenPresence";

    sendPresence({
        details: platformName,
        state: title,
        largeImageKey: platformName.toLowerCase(),
        largeImageText: platformName
    });
}

}

watchUrl(update);

setTimeout(
    update,
    1500
);

update();