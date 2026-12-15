import {
  ArrowRight,
  BookOpen,
  Code2,
  Home,
  Sparkles,
  Trophy,
  User,
} from "lucide-react";

interface SidebarProps {
  active: string;
  setActive: (value: string) => void;
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
}

const navItems = [
  { name: "Overview", icon: Home },
  { name: "Learn", icon: BookOpen },
  { name: "Practice", icon: Code2 },
  { name: "Compete", icon: Trophy },
  { name: "Profile", icon: User },
];

export default function Sidebar({
  active,
  setActive,
  menuOpen,
  setMenuOpen,
}: SidebarProps) {
  return (
    <>
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <a className="brand" href="#overview">
          <span className="brand-logo">
            <Code2 size={23} />
          </span>

          <span>
            Python<span className="brand-accent">Flow</span>
          </span>
        </a>

        <p className="nav-label">WORKSPACE</p>

        <nav>
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMenuOpen(false);
                }}
              >
                <Icon size={18} />

                {item.name}

                {item.name === "Learn" && (
                  <span className="nav-count">7</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <Sparkles size={20} />

            <h3>Keep the momentum.</h3>

            <p>
              A little Python every day can take you a long way.
            </p>

            <a href="#lessons">
              Continue learning <ArrowRight size={14} />
            </a>
          </div>

          <div className="user-mini">
            <div className="avatar">PF</div>

            <div>
              <strong>Python Learner</strong>
              <span>Beginner level</span>
            </div>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          className="overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}