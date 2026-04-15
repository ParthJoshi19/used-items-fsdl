import { Link, NavLink } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Used Items Portal
        </Link>

        <nav className="flex items-center gap-2">
          <NavLink to="/search" className={linkClass}>
            Search
          </NavLink>
          {!isAuthenticated && (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                Register
              </NavLink>
            </>
          )}

          {isAuthenticated && user?.role === "buyer" && <NavLink to="/buyer/dashboard" className={linkClass}>Buyer</NavLink>}
          {isAuthenticated && user?.role === "seller" && <NavLink to="/seller/dashboard" className={linkClass}>Seller</NavLink>}
          {isAuthenticated && user?.role === "admin" && <NavLink to="/admin/dashboard" className={linkClass}>Admin</NavLink>}

          {isAuthenticated && user?.role && <Badge className="ml-1" variant="default">{user.role}</Badge>}

          {isAuthenticated && (
            <Button type="button" onClick={logout} size="sm" variant="secondary" className="ml-2">
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
