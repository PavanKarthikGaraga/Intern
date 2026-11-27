'use client';
import { useEffect, useState } from 'react';

/** Slots 1–10 are always offered; any other slot with registered students is added. */
export const DEFAULT_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let cached = null; // shared across admin pages for the session

/** Slot numbers for admin slot filters, e.g. [1, 2, …, 10]. Never empty. */
export function useSlotOptions() {
  const [slots, setSlots] = useState(cached || DEFAULT_SLOTS);

  useEffect(() => {
    if (cached) return;
    fetch('/api/dashboard/admin/slots', { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => {
        if (data.success && Array.isArray(data.slots)) {
          cached = [...new Set([...DEFAULT_SLOTS, ...data.slots])].sort((a, b) => a - b);
          setSlots(cached);
        }
      })
      .catch(() => {}); // keep the default list
  }, []);

  return slots;
}

/** Display label for a slot option. */
export const slotOptionLabel = (s) => `Slot ${s}${Number(s) >= 10 ? ' (PBL)' : ''}`;
