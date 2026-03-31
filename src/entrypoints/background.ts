export default defineBackground(() => {
    browser.action.onClicked.addListener(async (tab) => {
        if (!tab.id) return;

        const results = await browser.scripting.executeScript({
            target: { tabId: tab.id },
            func: () =>
                document.getElementById("__mobile-switcher__") !== null,
        });

        const isActive = results?.[0]?.result;

        if (isActive) {
            await browser.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => {
                    const root = document.getElementById("__mobile-switcher__");
                    let iframeUrl: string | undefined;
                    try {
                        iframeUrl =
                            root?.querySelector("iframe")?.contentWindow
                                ?.location.href;
                    } catch {}
                    root?.remove();
                    document.documentElement.style.removeProperty("overflow");
                    if (iframeUrl && iframeUrl !== window.location.href) {
                        window.location.href = iframeUrl;
                    }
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
