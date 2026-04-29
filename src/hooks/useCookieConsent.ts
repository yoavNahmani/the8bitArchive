"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "cookie-consent";

export type ConsentStatus = "accepted" | "declined" | null;

export function useCookieConsent(): ConsentStatus {
 const [consent, setConsent] = useState<ConsentStatus>(null);

 useEffect(() => {
  setConsent(localStorage.getItem(STORAGE_KEY) as ConsentStatus);
 }, []);

 return consent;
}
