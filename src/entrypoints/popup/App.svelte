<script lang="ts">
    import { devices, type Device } from "@/lib/devices";
    import {
        selectedDeviceId,
        orientation,
        customWidth,
        customHeight,
    } from "@/lib/storage";

    let currentDeviceId = $state("iphone-16-pro");
    let currentOrientation = $state<"portrait" | "landscape">("portrait");
    let cWidth = $state(375);
    let cHeight = $state(812);
    let filter = $state<"all" | "phone" | "tablet">("all");

    const filteredDevices = $derived(
        filter === "all" ? devices : devices.filter((d) => d.type === filter),
    );

    $effect(() => {
        selectedDeviceId.getValue().then((v) => (currentDeviceId = v));
        orientation.getValue().then((v) => (currentOrientation = v));
        customWidth.getValue().then((v) => (cWidth = v));
        customHeight.getValue().then((v) => (cHeight = v));
    });

    async function selectDevice(device: Device) {
        currentDeviceId = device.id;
        await selectedDeviceId.setValue(device.id);
        activateSimulator();
    }

    async function toggleOrientation() {
        const next =
            currentOrientation === "portrait" ? "landscape" : "portrait";
        currentOrientation = next;
        await orientation.setValue(next);
    }

    async function activateSimulator() {
        const [tab] = await browser.tabs.query({
            active: true,
            currentWindow: true,
        });
        if (!tab?.id) return;

        await browser.scripting.executeScript({
            target: { tabId: tab.id },
            files: ["content-scripts/simulator.js"],
        });

        window.close();
    }
</script>

<main>
    <header>
        <h1>Mobile Switcher</h1>
        <button class="orientation-btn" onclick={toggleOrientation}>
            {currentOrientation === "portrait" ? "⬍" : "⬌"}
        </button>
    </header>

    <nav class="filters">
        <button
            class:active={filter === "all"}
            onclick={() => (filter = "all")}>All</button
        >
        <button
            class:active={filter === "phone"}
            onclick={() => (filter = "phone")}>Phones</button
        >
        <button
            class:active={filter === "tablet"}
            onclick={() => (filter = "tablet")}>Tablets</button
        >
    </nav>

    <ul class="device-list">
        {#each filteredDevices as device (device.id)}
            <li>
                <button
                    class="device-btn"
                    class:selected={currentDeviceId === device.id}
                    onclick={() => selectDevice(device)}
                >
                    <span class="device-name">{device.name}</span>
                    <span class="device-size"
                        >{device.width}×{device.height}</span
                    >
                </button>
            </li>
        {/each}
    </ul>
</main>

<style>
    :global(body) {
        margin: 0;
        font-family: system-ui, -apple-system, sans-serif;
        background: #1a1a2e;
        color: #e0e0e0;
    }

    main {
        width: 280px;
        padding: 12px;
    }

    header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
    }

    h1 {
        font-size: 14px;
        font-weight: 600;
        margin: 0;
    }

    .orientation-btn {
        background: #2a2a4a;
        border: 1px solid #3a3a5a;
        color: #e0e0e0;
        border-radius: 4px;
        padding: 4px 8px;
        cursor: pointer;
        font-size: 14px;
    }

    .filters {
        display: flex;
        gap: 4px;
        margin-bottom: 8px;
    }

    .filters button {
        flex: 1;
        padding: 4px;
        font-size: 11px;
        background: #2a2a4a;
        border: 1px solid #3a3a5a;
        color: #aaa;
        border-radius: 4px;
        cursor: pointer;
    }

    .filters button.active {
        background: #3a3a6a;
        color: #fff;
        border-color: #5a5a8a;
    }

    .device-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .device-btn {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 10px;
        background: transparent;
        border: 1px solid transparent;
        color: #ccc;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
    }

    .device-btn:hover {
        background: #2a2a4a;
    }

    .device-btn.selected {
        background: #2a2a5a;
        border-color: #5a5aaa;
        color: #fff;
    }

    .device-size {
        color: #777;
        font-size: 11px;
    }
</style>
