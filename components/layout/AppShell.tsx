"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = {
    "/": "Overview",
    "/learn": "Learn",
    "/practice": "Practice",
    "/compete": "Compete",
    "/profile": "Profile",
  }[pathname] ?? "Overview";

  return (
    <main className="app">
      <Sidebar
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <section className="main-area">
        <Topbar
          active={active}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        {children}
      </section>
    </main>
  );
}