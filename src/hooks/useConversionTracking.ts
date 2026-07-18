"use client";

import { useCallback } from "react";
import {
  track,
  trackConversion,
  trackPageView,
  type EventName,
  type EventParams,
  type ConversionPII,
} from "@/lib/analytics";

export function useConversionTracking() {
  const trackEvent = useCallback(
    (event: EventName, params?: EventParams) => track(event, params),
    [],
  );

  const trackBookingSuccess = useCallback(
    (params: EventParams & ConversionPII) =>
      trackConversion("booking_success", params),
    [],
  );

  const trackPage = useCallback(
    (url: string) => trackPageView(url),
    [],
  );

  return { track: trackEvent, trackConversion: trackBookingSuccess, trackPageView: trackPage };
}
