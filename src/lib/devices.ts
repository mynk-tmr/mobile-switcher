export type Device = {
    id: string;
    name: string;
    width: number;
    height: number;
    userAgent: string;
    type: "phone" | "tablet" | "desktop";
    brand: "apple" | "samsung" | "google" | "generic";
};

export const devices: Device[] = [
    /* ── Phones ──────────── */
    {
        id: "iphone-16-pro-max",
        name: "iPhone 16 Pro Max",
        width: 440,
        height: 956,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        type: "phone",
        brand: "apple",
    },
    {
        id: "iphone-16-pro",
        name: "iPhone 16 Pro",
        width: 402,
        height: 874,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        type: "phone",
        brand: "apple",
    },
    {
        id: "iphone-15",
        name: "iPhone 15",
        width: 393,
        height: 852,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        type: "phone",
        brand: "apple",
    },
    {
        id: "iphone-14",
        name: "iPhone 14",
        width: 390,
        height: 844,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
        type: "phone",
        brand: "apple",
    },
    {
        id: "iphone-se",
        name: "iPhone SE",
        width: 375,
        height: 667,
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        type: "phone",
        brand: "apple",
    },
    {
        id: "android-412x915",
        name: "Pixel 9",
        width: 412,
        height: 915,
        userAgent:
            "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36",
        type: "phone",
        brand: "google",
    },
    {
        id: "pixel-8",
        name: "Pixel 8",
        width: 412,
        height: 892,
        userAgent:
            "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36",
        type: "phone",
        brand: "google",
    },
    {
        id: "galaxy-s24",
        name: "Galaxy S24",
        width: 360,
        height: 780,
        userAgent:
            "Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36",
        type: "phone",
        brand: "samsung",
    },
    {
        id: "galaxy-z-fold-5-folded",
        name: "Galaxy Z Fold 5 (folded)",
        width: 344,
        height: 882,
        userAgent:
            "Mozilla/5.0 (Linux; Android 14; SM-F946B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36",
        type: "phone",
        brand: "samsung",
    },
    {
        id: "galaxy-z-fold-5-open",
        name: "Galaxy Z Fold 5 (open)",
        width: 904,
        height: 882,
        userAgent:
            "Mozilla/5.0 (Linux; Android 14; SM-F946B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        type: "tablet",
        brand: "samsung",
    },
    {
        id: "small-phone",
        name: "Small phone (320)",
        width: 320,
        height: 568,
        userAgent: "",
        type: "phone",
        brand: "generic",
    },
    /* ── Tablets ──────────── */
    {
        id: "ipad-pro-12",
        name: 'iPad Pro 12.9"',
        width: 1024,
        height: 1366,
        userAgent:
            "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        type: "tablet",
        brand: "apple",
    },
    {
        id: "ipad-pro-11",
        name: 'iPad Pro 11"',
        width: 834,
        height: 1194,
        userAgent:
            "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        type: "tablet",
        brand: "apple",
    },
    {
        id: "ipad-air",
        name: "iPad Air",
        width: 820,
        height: 1180,
        userAgent:
            "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
        type: "tablet",
        brand: "apple",
    },
    {
        id: "ipad-mini-7",
        name: "iPad Mini 7",
        width: 744,
        height: 1133,
        userAgent:
            "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        type: "tablet",
        brand: "apple",
    },
    {
        id: "galaxy-tab-s10",
        name: "Galaxy Tab S10",
        width: 800,
        height: 1340,
        userAgent:
            "Mozilla/5.0 (Linux; Android 15; SM-X820) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        type: "tablet",
        brand: "samsung",
    },
    {
        id: "galaxy-tab-s9",
        name: "Galaxy Tab S9",
        width: 800,
        height: 1280,
        userAgent:
            "Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        type: "tablet",
        brand: "samsung",
    },
    {
        id: "surface-pro",
        name: "Surface Pro",
        width: 912,
        height: 1368,
        userAgent:
            "Mozilla/5.0 (Windows NT 10.0; ARM; Surface Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36",
        type: "tablet",
        brand: "generic",
    },
    {
        id: "tablet-768",
        name: "Tablet (768)",
        width: 768,
        height: 1024,
        userAgent: "",
        type: "tablet",
        brand: "generic",
    },
    /* ── Desktops (height leaves room for the browser bars) ── */
    {
        id: "wide-1024",
        name: "Wide start",
        width: 1024,
        height: 650,
        userAgent: "",
        type: "desktop",
        brand: "generic",
    },
    {
        id: "laptop-150",
        name: "150% (1920×1080)",
        width: 1280,
        height: 600,
        userAgent: "",
        type: "desktop",
        brand: "generic",
    },
    {
        id: "laptop-hd",
        name: "HD (1366×768)",
        width: 1366,
        height: 650,
        userAgent: "",
        type: "desktop",
        brand: "generic",
    },
    {
        id: "macbook-air",
        name: "Air (1440×900)",
        width: 1440,
        height: 780,
        userAgent: "",
        type: "desktop",
        brand: "generic",
    },
    {
        id: "full-hd",
        name: "FHD (1920×1080)",
        width: 1920,
        height: 950,
        userAgent: "",
        type: "desktop",
        brand: "generic",
    },
];

export function getDeviceById(id: string) {
    return devices.find((d) => d.id === id);
}
