import { defineConfig } from "wxt";

export default defineConfig({
    srcDir: "src",
    modules: ["@wxt-dev/module-svelte"],
    manifest: {
        name: "Mobile Switcher",
        description: "Smartphone and tablet simulator for responsive testing",
        permissions: ["scripting", "tabs", "activeTab", "storage"],
        action: {},
    },
});
