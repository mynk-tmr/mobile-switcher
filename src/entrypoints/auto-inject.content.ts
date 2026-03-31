import { isActive } from "@/lib/storage";

export default defineContentScript({
    matches: ["<all_urls>"],
    runAt: "document_idle",

    async main() {
        if (window !== window.top) return;
        if (document.getElementById("__mobile-switcher__")) return;

        const active = await isActive.getValue();
        if (!active) return;

        await chrome.runtime.sendMessage({ type: "inject-simulator" });
    },
});
