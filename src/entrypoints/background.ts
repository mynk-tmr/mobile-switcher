export default defineBackground(() => {
    browser.action.onClicked.addListener(async (tab) => {
        if (!tab.id) return;

        const results = await browser.scripting.executeScript({
            target: { tabId: tab.id },
            func: () =>
                document.getElementById("__mobile-switcher-frame__") !== null,
        });

        const isActive = results?.[0]?.result;

        if (isActive) {
            await browser.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => {
                    const frame = document.getElementById(
                        "__mobile-switcher-frame__",
                    );
                    frame?.remove();
                    document.documentElement.style.removeProperty("overflow");
                },
            });
        } else {
            await browser.scripting.executeScript({
                target: { tabId: tab.id },
                files: ["content-scripts/simulator.js"],
            });
        }
    });
});
