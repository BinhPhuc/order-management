"use client";
export function notifyAuthChange() {
  if (typeof window !== "undefined") {
    const event = new StorageEvent("storage", {
      key: "accessToken",
    });
    window.dispatchEvent(event);
  }
}
