import { devices, getDeviceById, type Device } from "@/lib/devices";
import { selectedDeviceId, orientation, isActive } from "@/lib/storage";

export default defineContentScript({
    matches: ["<all_urls>"],
    runAt: "document_idle",
    registration: "runtime",

    async main() {
        if (document.getElementById("__mobile-switcher__")) return;

        const deviceId = await selectedDeviceId.getValue();
        const orient = await orientation.getValue();
        const device = getDeviceById(deviceId) ?? devices[0];
        await selectedDeviceId.setValue(device.id);

        await isActive.setValue(true);
        buildSimulator(device, orient);
    },
});

/* ── Scale ──────────── */

function calcScale(devW: number, devH: number, areaW: number, areaH: number) {
    const pad = 40;
    const sx = (areaW - pad) / devW;
    const sy = (areaH - pad) / devH;
    return Math.min(sx, sy, 1);
}

/* ── Main builder ──────────── */

function buildSimulator(device: Device, orient: "portrait" | "landscape") {
    const PANEL_W = 240;
    let currentDevice = device;
    let currentOrient = orient;

    const root = el("div", {
        id: "__mobile-switcher__",
        style: css`
            position: fixed;
            inset: 0;
            z-index: 2147483647;
            display: flex;
            background: #1c1c1c;
            font-family: system-ui, -apple-system, sans-serif;
        `,
    });

    /* ── Device area (left) ──────────── */

    const deviceArea = el("div", {
        style: css`
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            min-width: 0;
        `,
    });

    const container = el("div", {
        style: css`
            position: relative;
            transform-origin: center center;
        `,
    });

    const label = el("div", {
        style: css`
            position: absolute;
            top: -24px;
            left: 50%;
            transform: translateX(-50%);
            color: #666;
            font-size: 11px;
            white-space: nowrap;
            pointer-events: none;
        `,
    });

    const frame = document.createElement("iframe");
    frame.addEventListener("load", hideScrollbars);
    frame.style.cssText = css`
        border: 2px solid #333;
        border-radius: 12px;
        background: white;
        box-shadow: 0 0 30px rgba(0, 0, 0, 0.4);
        display: block;
    `;

    container.append(label, frame);
    deviceArea.appendChild(container);

    /* ── Side panel (right) ──────────── */

    const panel = el("div", {
        style: css`
            width: ${PANEL_W}px;
            background: #222;
            border-left: 1px solid #333;
            overflow-y: auto;
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            scrollbar-width: thin;
            scrollbar-color: #444 transparent;
        `,
    });

    /* header */
    const header = el("div", {
        style: css`
            display: flex;
            align-items: center;
            justify-content: space-between;
        `,
    });
    header.append(
        el("span", {
            textContent: "Devices",
            style: css`
                font-size: 13px;
                font-weight: 600;
                color: #ccc;
            `,
        }),
        (() => {
            const row = el("div", {
                style: css`
                    display: flex;
                    gap: 4px;
                `,
            });

            const orientBtn = el("button", {
                textContent: currentOrient === "portrait" ? "\u2b0d" : "\u2b0c",
                style: panelBtnStyle(),
            });
            orientBtn.onclick = async () => {
                currentOrient =
                    currentOrient === "portrait" ? "landscape" : "portrait";
                await orientation.setValue(currentOrient);
                orientBtn.textContent =
                    currentOrient === "portrait" ? "\u2b0d" : "\u2b0c";
                applyDevice();
            };

            const closeBtn = el("button", {
                textContent: "\u2715",
                style: panelBtnStyle(),
            });
            closeBtn.onclick = async () => {
                await isActive.setValue(false);
                let iframeUrl: string | undefined;
                try {
                    iframeUrl = frame.contentWindow?.location.href;
                } catch {}
                root.remove();
                document.documentElement.style.removeProperty("overflow");
                if (iframeUrl && iframeUrl !== window.location.href) {
                    window.location.href = iframeUrl;
                }
            };

            row.append(orientBtn, closeBtn);
            return row;
        })(),
    );
    panel.appendChild(header);

    /* filters */
    const filters = ["all", "phone", "tablet", "desktop"] as const;
    const filterLabels = { all: "All", phone: "Phones", tablet: "Tablets", desktop: "Desktops" };
    let activeFilter: (typeof filters)[number] = "all";
    const filterRow = el("div", {
        style: css`
            display: flex;
            gap: 4px;
        `,
    });
    const filterBtns: HTMLButtonElement[] = [];
    for (const f of filters) {
        const btn = el("button", {
            textContent: filterLabels[f],
            style: filterBtnStyle(f === activeFilter),
        });
        btn.onclick = () => {
            activeFilter = f;
            filterBtns.forEach((b, i) => {
                b.style.cssText = filterBtnStyle(
                    filters[i] === f,
                );
            });
            renderDeviceList();
        };
        filterBtns.push(btn);
        filterRow.appendChild(btn);
    }
    panel.appendChild(filterRow);

    /* device list */
    const listContainer = el("div", {
        style: css`
            display: flex;
            flex-direction: column;
            gap: 2px;
        `,
    });
    panel.appendChild(listContainer);

    function renderDeviceList() {
        listContainer.innerHTML = "";
        const filtered =
            activeFilter === "all"
                ? devices
                : devices.filter((d) => d.type === activeFilter);
        for (const d of filtered) {
            const isSelected = d.id === currentDevice.id;
            const btn = el("button", {
                style: deviceBtnStyle(isSelected),
            });
            const nameSpan = el("span", {
                textContent: d.name,
                style: css`
                    font-size: 12px;
                `,
            });
            const sizeSpan = el("span", {
                textContent: `${d.width}\u00d7${d.height}`,
                style: css`
                    font-size: 10px;
                    color: #666;
                `,
            });
            btn.append(nameSpan, sizeSpan);
            btn.onmouseenter = () => {
                if (d.id !== currentDevice.id)
                    btn.style.background = "#2a2a2a";
            };
            btn.onmouseleave = () => {
                btn.style.cssText = deviceBtnStyle(d.id === currentDevice.id);
            };
            btn.onclick = async () => {
                currentDevice = d;
                await selectedDeviceId.setValue(d.id);
                applyDevice();
                renderDeviceList();
            };
            listContainer.appendChild(btn);
        }
    }

    /* ── Apply device dimensions ──────────── */

    function applyDevice() {
        const rotated = currentDevice.type !== "desktop" && currentOrient === "landscape";
        const w = rotated ? currentDevice.height : currentDevice.width;
        const h = rotated ? currentDevice.width : currentDevice.height;
        const areaW = window.innerWidth - PANEL_W;
        const areaH = window.innerHeight;
        const scale = calcScale(w, h, areaW, areaH);

        container.style.width = `${w}px`;
        container.style.height = `${h}px`;
        container.style.transform = `scale(${scale})`;
        frame.style.width = `${w}px`;
        frame.style.height = `${h}px`;
        label.textContent = `${currentDevice.name} \u2014 ${w}\u00d7${h}`;

        if (!frame.src || frame.src === "about:blank") {
            frame.src = window.location.href;
        }
    }

    /* ── Assemble ──────────── */

    root.append(deviceArea, panel);
    document.body.appendChild(root);
    document.documentElement.style.overflow = "hidden";

    renderDeviceList();
    applyDevice();

    window.addEventListener("resize", () => applyDevice());
}

/* ── Helpers ──────────── */

function el<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    props?: Partial<HTMLElementTagNameMap[K]> & { style?: string },
): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (props) {
        for (const [k, v] of Object.entries(props)) {
            if (k === "style") node.style.cssText = v as string;
            else (node as any)[k] = v;
        }
    }
    return node;
}

function css(strings: TemplateStringsArray, ...vals: unknown[]) {
    return String.raw(strings, ...vals).replace(/\s+/g, " ").trim();
}

function hideScrollbars(this: HTMLIFrameElement) {
    try {
        const doc = this.contentDocument;
        if (doc) {
            const s = doc.createElement("style");
            s.textContent = `*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important}`;
            doc.head.appendChild(s);
        }
    } catch {}
}

function panelBtnStyle() {
    return css`
        background: #2a2a2a;
        border: 1px solid #3a3a3a;
        color: #ccc;
        border-radius: 4px;
        padding: 2px 8px;
        cursor: pointer;
        font-size: 14px;
    `;
}

function filterBtnStyle(active: boolean) {
    return css`
        flex: 1;
        padding: 4px;
        font-size: 11px;
        background: ${active ? "#3d3d3d" : "#2a2a2a"};
        border: 1px solid ${active ? "#555" : "#3a3a3a"};
        color: ${active ? "#fff" : "#aaa"};
        border-radius: 4px;
        cursor: pointer;
    `;
}

function deviceBtnStyle(selected: boolean) {
    return css`
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 10px;
        background: ${selected ? "#333" : "transparent"};
        border: 1px solid ${selected ? "#555" : "transparent"};
        color: ${selected ? "#fff" : "#ccc"};
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
    `;
}
