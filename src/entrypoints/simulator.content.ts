import { getDeviceById, type Device } from "@/lib/devices";
import { selectedDeviceId, orientation } from "@/lib/storage";

export default defineContentScript({
    matches: ["<all_urls>"],
    runAt: "document_idle",
    registration: "runtime",

    async main() {
        const deviceId = await selectedDeviceId.getValue();
        const orient = await orientation.getValue();
        const device = getDeviceById(deviceId);
        if (!device) return;

        injectSimulatorFrame(device, orient);
    },
});

function applyScale(container: HTMLElement, devW: number, devH: number) {
    const pad = 60;
    const scaleX = (window.innerWidth - pad) / devW;
    const scaleY = (window.innerHeight - pad) / devH;
    const scale = Math.min(scaleX, scaleY, 1);
    container.style.transform = `scale(${scale})`;
}

function injectSimulatorFrame(
    device: Device,
    orient: "portrait" | "landscape",
) {
    const width = orient === "portrait" ? device.width : device.height;
    const height = orient === "portrait" ? device.height : device.width;

    let wrapper = document.getElementById("__mobile-switcher-frame__");

    if (wrapper) {
        const container = wrapper.querySelector(
            "[data-container]",
        ) as HTMLElement;
        const frame = wrapper.querySelector("iframe");
        const label = wrapper.querySelector("[data-label]") as HTMLElement;
        if (container) {
            container.style.width = `${width}px`;
            container.style.height = `${height}px`;
            applyScale(container, width, height);
        }
        if (frame) {
            frame.style.width = `${width}px`;
            frame.style.height = `${height}px`;
        }
        if (label)
            label.textContent = `${device.name} \u2014 ${width}\u00d7${height}`;
        return;
    }

    wrapper = document.createElement("div");
    wrapper.id = "__mobile-switcher-frame__";
    wrapper.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #1a1a2e;
    `;

    const container = document.createElement("div");
    container.setAttribute("data-container", "");
    container.style.cssText = `
        position: relative;
        width: ${width}px;
        height: ${height}px;
        transform-origin: center center;
    `;
    applyScale(container, width, height);

    const frame = document.createElement("iframe");
    frame.src = window.location.href;
    frame.style.cssText = `
        width: ${width}px;
        height: ${height}px;
        border: 2px solid #333;
        border-radius: 12px;
        background: white;
        box-shadow: 0 0 40px rgba(0,0,0,0.5);
    `;

    const label = document.createElement("div");
    label.setAttribute("data-label", "");
    label.textContent = `${device.name} \u2014 ${width}\u00d7${height}`;
    label.style.cssText = `
        position: absolute;
        top: -24px;
        left: 50%;
        transform: translateX(-50%);
        color: #888;
        font: 12px/1 system-ui, sans-serif;
        pointer-events: none;
        white-space: nowrap;
    `;

    const closeBtn = document.createElement("button");
    closeBtn.textContent = "\u2715";
    closeBtn.style.cssText = `
        position: absolute;
        top: -24px;
        right: 0;
        color: #aaa;
        background: none;
        border: none;
        font-size: 18px;
        cursor: pointer;
        z-index: 1;
    `;
    closeBtn.onclick = () => {
        wrapper!.remove();
        document.documentElement.style.removeProperty("overflow");
    };

    container.append(label, closeBtn, frame);
    wrapper.appendChild(container);
    document.body.appendChild(wrapper);
    document.documentElement.style.overflow = "hidden";
}
