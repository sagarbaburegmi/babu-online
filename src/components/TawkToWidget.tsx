"use client";

import { useEffect } from "react";

const SCRIPT_ID = "tawk-to-widget";

export function TawkToWidget() {
  useEffect(() => {
    const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID;
    const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || "default";

    if (!propertyId) {
      if (process.env.NODE_ENV === "development") {
        console.warn(
          "tawk.to is not loaded because NEXT_PUBLIC_TAWK_PROPERTY_ID is missing.",
        );
      }
      return;
    }

    if (document.getElementById(SCRIPT_ID)) {
      return;
    }

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    document.head.appendChild(script);
  }, []);

  return null;
}
