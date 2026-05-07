"use client";

import { useEffect } from "react";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  // Preserve any server-rendered body styling and only ensure antialiasing.
  useEffect(() => {
    document.body.classList.add("antialiased");
  }, []);

  return <div className="antialiased">{children}</div>;
}
