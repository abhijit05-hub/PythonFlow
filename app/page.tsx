"use client";

import { useState } from "react";

import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import DashboardContent from "@/components/dashboard/DashboardContent";

export default function HomePage() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="app">
      <Sidebar
        active={active}
        setActive={setActive}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <section className="main-area">
        <Topbar
          active={active}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />

        <DashboardContent />
      </section>
    </main>
  );
}