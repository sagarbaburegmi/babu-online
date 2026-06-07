"use client";

declare global {
  interface Window {
    Tawk_API?: {
      maximize?: () => void;
      toggle?: () => void;
      showWidget?: () => void;
    };
    Tawk_LoadStart?: Date;
  }
}

export function openTawkToChat() {
  const api = window.Tawk_API;

  if (api?.maximize) {
    api.maximize();
    return true;
  }

  if (api?.toggle) {
    api.toggle();
    return true;
  }

  window.location.hash = "contact";
  return false;
}
