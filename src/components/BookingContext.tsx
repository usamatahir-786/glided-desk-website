"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type WorkspaceOption =
  | "Hot Desks"
  | "Dedicated Desks"
  | "Private Offices"
  | "Meeting Rooms"
  | "Shared Spaces";

interface BookingContextValue {
  preferredWorkspace: WorkspaceOption;
  setPreferredWorkspace: (value: WorkspaceOption) => void;
  selectAndScrollToBooking: (value: WorkspaceOption) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [preferredWorkspace, setPreferredWorkspace] =
    useState<WorkspaceOption>("Hot Desks");

  const selectAndScrollToBooking = (value: WorkspaceOption) => {
    setPreferredWorkspace(value);
    const el = document.getElementById("book-tour");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <BookingContext.Provider
      value={{
        preferredWorkspace,
        setPreferredWorkspace,
        selectAndScrollToBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookingPreference() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error(
      "useBookingPreference must be used within a BookingProvider"
    );
  }
  return ctx;
}
