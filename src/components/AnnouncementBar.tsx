"use client";

import { useState } from "react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-black text-white text-center py-2 px-4 text-xs tracking-widest relative">
      <p>
        YOU ARE <span className="font-bold">KES 5,000</span> AWAY FROM FREE
        SHIPPING
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
        aria-label="Close announcement"
      >
        &times;
      </button>
    </div>
  );
}
