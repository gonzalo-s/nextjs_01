"use client";

import { useState } from "react";

// "use client" is required only because this educational control has interactive
// browser state and an onClick handler. Product fetching remains on the server.
export function ArchitectureToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className="architecture-toggle">
      <button type="button" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "Hide" : "Show"} request path
      </button>
      {isOpen && (
        <p>
          Browser → Server Component → BFF service → DummyJSON
        </p>
      )}
    </aside>
  );
}
