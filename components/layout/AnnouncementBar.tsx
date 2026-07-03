"use client";

import { X } from "lucide-react";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  dismissAnnouncement,
  selectAnnouncementDismissed,
} from "@/store/slices/uiSlice";

export function AnnouncementBar() {
  const dispatch = useAppDispatch();
  const dismissed = useAppSelector(selectAnnouncementDismissed);

  if (dismissed) return null;

  return (
    <div className="relative z-40 bg-ink-800 text-ivory-50">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.15em]">
          Free shipping nationwide on orders over Rs. 5,000
        </p>
        <button
          onClick={() => dispatch(dismissAnnouncement())}
          className="absolute right-4 flex h-9 w-9 items-center justify-center text-ivory-50/60 hover:text-ivory-50 transition-colors"
          aria-label="Dismiss announcement"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
