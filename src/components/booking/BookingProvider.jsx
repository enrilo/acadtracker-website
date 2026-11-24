"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import BookingDialog from "./BookingDialog";
import { trackEvent } from "@/lib/analytics";

const BookingContext = createContext({ openBooking: () => {} });

export function useBooking() {
  return useContext(BookingContext);
}

/** Renders the booking popup once for the whole site and exposes `openBooking()`. */
export default function BookingProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const bookedRef = useRef(false);

  const openBooking = useCallback(() => {
    // Start fresh if the previous session ended in a booking.
    if (bookedRef.current) {
      bookedRef.current = false;
      setSessionKey((k) => k + 1);
    }
    setOpen(true);
  }, []);

  // Shareable link: any page with ?book=walkthrough opens the popup on load
  // (/book-a-walkthrough redirects here; see next.config.mjs). The param is
  // stripped afterwards so a refresh or closing the popup doesn't reopen it.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("book") !== "walkthrough") return;
    url.searchParams.delete("book");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    trackEvent("book_walkthrough_click", { location: "direct_link" });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    openBooking();
  }, [openBooking]);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingDialog
        key={sessionKey}
        open={open}
        onClose={() => setOpen(false)}
        onBooked={() => {
          bookedRef.current = true;
        }}
      />
    </BookingContext.Provider>
  );
}
