import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, LogIn, LogOut, Shield } from "lucide-react";
import { useAdmin } from "@/contexts/AdminContext";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/activities", label: "مبادرات التطوعية" },
  { to: "/gallery", label: "معرض الصور" },
  { to: "/achievements", label: "إنجازات التطوع" },
  { to: "/team", label: "أعضاء الفريق" },
  { to: "/partners", label: "الشراكات المجتمعية" },
  { to: "/about", label: "عن المبادرة" },
  { to: "/contact", label: "تواصل معنا" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAdmin, logout } = useAdmin();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-card/90 backdrop-blur-md border-b shadow-sm">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-cairo font-bold text-lg text-primary">
          <span className="text-2xl">🌱</span>
          <span>التطوع المدرسي</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link
              to="/admin"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                location.pathname === "/admin"
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:bg-secondary"
              }`}
            >
              <Shield className="w-4 h-4" />
              لوحة التحكم
            </Link>
          )}
          {isAdmin ? (
            <Button variant="outline" size="sm" onClick={logout} className="mr-2">
              <LogOut className="w-4 h-4 ml-1" />
              خروج
            </Button>
          ) : (
            <Link to="/login">
              <Button variant="outline" size="sm" className="mr-2">
                <LogIn className="w-4 h-4 ml-1" />
                دخول المشرف
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t bg-card animate-fade-in">
          <div className="container py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  location.pathname === link.to
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium flex items-center gap-1 hover:bg-secondary"
              >
                <Shield className="w-4 h-4" />
                لوحة التحكم
              </Link>
            )}
            {isAdmin ? (
              <Button variant="outline" size="sm" onClick={() => { logout(); setOpen(false); }}>
                <LogOut className="w-4 h-4 ml-1" />
                خروج
              </Button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  <LogIn className="w-4 h-4 ml-1" />
                  دخول المشرف
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
