import { Home, Heart, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

export const BottomNav = () => {
  const location = useLocation();

  const navItems = [
    { to: "/", icon: Home, label: "Discover" },
    { to: "/wishlist", icon: Heart, label: "Wishlist" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border/50 z-50 shadow-lg">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-2">
        {navItems.map(({ to, icon: Icon, label }) => {
          const isActive = location.pathname === to;
          
          return (
            <NavLink
              key={to}
              to={to}
              className="relative flex flex-col items-center gap-1 py-2 px-6 rounded-2xl transition-all duration-300 text-muted-foreground hover:text-foreground group"
            >
              {/* Active indicator background */}
              {isActive && (
                <div className="absolute inset-0 bg-primary/10 rounded-2xl scale-100 transition-transform duration-300" />
              )}
              
              {/* Icon with scale animation */}
              <div className={`relative transition-all duration-300 ${
                isActive ? "scale-110 -translate-y-0.5" : "group-hover:scale-105"
              }`}>
                <Icon 
                  className={`h-6 w-6 transition-all duration-300 ${
                    isActive ? "text-primary stroke-[2.5]" : ""
                  }`}
                />
                
                {/* Dot indicator above active icon */}
                {isActive && (
                  <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary animate-pulse" />
                )}
              </div>

              {/* Label with color transition */}
              <span className={`relative text-xs font-medium transition-all duration-300 ${
                isActive ? "text-primary font-semibold" : "text-muted-foreground"
              }`}>
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
