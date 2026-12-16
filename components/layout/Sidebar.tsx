import Link from "next/link";
import { usePathname } from "next/navigation";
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
  menuOpen: boolean;
  setMenuOpen: (value: boolean) => void;
}

const navItems = [
  { name: "Overview", href: "/", icon: Home },
  { name: "Learn", href: "/learn", icon: BookOpen },
  { name: "Practice", href: "/practice", icon: Code2 },
  { name: "Compete", href: "/compete", icon: Trophy },
  { name: "Profile", href: "/profile", icon: User },
];

export default function Sidebar({
  menuOpen,
  setMenuOpen,
}: SidebarProps) {
  const pathname = usePathname();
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
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-item ${isActive ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={18} />

                {item.name}

                {item.name === "Learn" && (
                  <span className="nav-count">7</span>
                )}
              </Link>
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