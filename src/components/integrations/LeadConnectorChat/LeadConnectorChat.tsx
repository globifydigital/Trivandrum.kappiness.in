"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { track } from "@/lib/analytics";

/**
 * Reusable LeadConnectorChat integration component.
 * Defer-loads the chat widget script on first user interaction or a safe fallback delay
 * to protect Lighthouse scores and Core Web Vitals (LCP, CLS, INP).
 * Integrates with the project's standard conversion tracking system.
 */
export function LeadConnectorChat() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const locationId = process.env.NEXT_PUBLIC_LEADCONNECTOR_LOCATION_ID;

  useEffect(() => {
    // 1. Defer script loading until first user interaction or a 4-second safety timeout
    let loaded = false;

    function triggerLoad() {
      if (loaded) return;
      loaded = true;
      setShouldLoad(true);
      cleanupListeners();
    }

    function cleanupListeners() {
      window.removeEventListener("scroll", triggerLoad);
      window.removeEventListener("mousemove", triggerLoad);
      window.removeEventListener("touchstart", triggerLoad);
      window.removeEventListener("keydown", triggerLoad);
    }

    window.addEventListener("scroll", triggerLoad, { passive: true });
    window.addEventListener("mousemove", triggerLoad, { passive: true });
    window.addEventListener("touchstart", triggerLoad, { passive: true });
    window.addEventListener("keydown", triggerLoad, { passive: true });

    const timer = setTimeout(triggerLoad, 4000);

    return () => {
      clearTimeout(timer);
      cleanupListeners();
    };
  }, []);

  useEffect(() => {
    if (!shouldLoad || !locationId) return;

    let isWidgetOpenedTracked = false;
    let isWidgetStartedTracked = false;

    // 2. Setup GHL Lifecycle listeners on custom events and APIs
    const handleWidgetLoaded = (event: Event) => {
      // Track load completion
      track("chat_widget_loaded", {
        cta_label: "LeadConnector Chat Widget",
        cta_type: "external",
      });

      const customEvent = event as CustomEvent;
      const widgetElement = customEvent.detail;

      if (!widgetElement) return;

      // Track when the widget is opened via MutationObserver
      const observer = new MutationObserver(() => {
        try {
          const chatWidget = (window as any).leadConnector?.chatWidget;
          if (chatWidget && typeof chatWidget.isActive === "function") {
            const active = chatWidget.isActive();
            if (active && !isWidgetOpenedTracked) {
              isWidgetOpenedTracked = true;
              track("chat_widget_opened", {
                cta_label: "LeadConnector Chat Widget",
                cta_type: "external",
              });
            } else if (!active) {
              isWidgetOpenedTracked = false;
            }
          }
        } catch {
          // Fallback if APIs fail
        }
      });

      observer.observe(widgetElement, {
        attributes: true,
        attributeFilter: ["style", "class"],
      });

      // Track when the widget form is submitted (user starts chat)
      try {
        const chatWidget = (window as any).leadConnector?.chatWidget;
        if (chatWidget && typeof chatWidget.registerBeforeSubmit === "function") {
          chatWidget.registerBeforeSubmit(() => {
            if (!isWidgetStartedTracked) {
              isWidgetStartedTracked = true;
              track("chat_widget_started", {
                cta_label: "LeadConnector Chat Widget",
                cta_type: "external",
              });
            }
            return true;
          });
        }
      } catch {
        // Fallback if GHL API fails
      }

      return () => {
        observer.disconnect();
      };
    };

    window.addEventListener("LC_chatWidgetLoaded", handleWidgetLoaded, false);

    return () => {
      window.removeEventListener("LC_chatWidgetLoaded", handleWidgetLoaded, false);
    };
  }, [shouldLoad, locationId]);

  if (!shouldLoad || !locationId) return null;

  return (
    <Script
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-location-id={locationId}
      strategy="lazyOnload"
      id="leadconnector-chat-loader"
    />
  );
}
