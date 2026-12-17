"use client";

import { useEffect } from "react";
import Smartlook from "smartlook-client";

const SMARTLOOK_KEY = "b1074a2b5b1175feae769d4491771855af8d2271";

export function SmartlookAnalytics() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      Smartlook.init(SMARTLOOK_KEY, { region: "eu" });
    }
  }, []);
  return null;
}
