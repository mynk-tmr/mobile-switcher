const KEYS = {
    deviceId: "selectedDeviceId",
    orientation: "orientation",
    customWidth: "customWidth",
    customHeight: "customHeight",
} as const;

async function get<T>(key: string, fallback: T): Promise<T> {
    const result = await chrome.storage.local.get(key);
    return (result[key] as T) ?? fallback;
}

async function set<T>(key: string, value: T) {
    await chrome.storage.local.set({ [key]: value });
}

export const selectedDeviceId = {
    getValue: () => get(KEYS.deviceId, "iphone-16-pro"),
    setValue: (v: string) => set(KEYS.deviceId, v),
};

export const orientation = {
    getValue: () => get<"portrait" | "landscape">(KEYS.orientation, "portrait"),
    setValue: (v: "portrait" | "landscape") => set(KEYS.orientation, v),
};

export const customWidth = {
    getValue: () => get(KEYS.customWidth, 375),
    setValue: (v: number) => set(KEYS.customWidth, v),
};

export const customHeight = {
    getValue: () => get(KEYS.customHeight, 812),
    setValue: (v: number) => set(KEYS.customHeight, v),
};

export const isActive = {
    getValue: () => get("isActive", false),
    setValue: (v: boolean) => set("isActive", v),
};
