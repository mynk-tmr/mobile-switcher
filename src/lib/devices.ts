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
        id: "pixel-9",
        name: "Pixel 9",
        width: 412,
        height: 915,
        userAgent:
            "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36",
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
        id: "responsive",
        name: "Responsive",
        width: 375,
        height: 812,
        userAgent: "",
        type: "phone",
        brand: "generic",
    },
];

export function getDeviceById(id: string) {
    return devices.find((d) => d.id === id);
}
