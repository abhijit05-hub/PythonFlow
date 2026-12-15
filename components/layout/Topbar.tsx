import { Flame, Menu, X } from "lucide-react";

interface TopbarProps {
  active: string;
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
}

export default function Topbar({
  active,
  menuOpen,
  setMenuOpen,
}: TopbarProps) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <span className="muted">Workspace /</span>

        <strong>{active}</strong>
      </div>

      <div className="streak">
        <Flame size={17} />
        4 day streak
      </div>
    </header>
  );
}