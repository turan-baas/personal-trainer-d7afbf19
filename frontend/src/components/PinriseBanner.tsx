'use client';
import { useEffect } from 'react';

export default function PinriseBanner() {
  useEffect(() => {
    // Load the dynamic banner script which reads the latest settings from the server.
    // This means any text/price/style changes in the dashboard apply immediately.
    const existing = document.getElementById('pinrise-banner-script');
    if (existing) return;
    const script = document.createElement('script');
    script.id = 'pinrise-banner-script';
    script.src = "https://portal.pinrise.io/api/portal/banner.js?id=d7afbf19-08c5-40db-8295-f59cd7ec45d6";
    script.defer = true;
    document.body.appendChild(script);
  }, []);

  return null;
}
