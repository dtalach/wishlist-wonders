import { Home, Heart, User } from "lucide-react";
import { NavLink } from "@/components/NavLink";

export const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto px-4">
        <NavLink
          to="/"
          className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          activeClassName="text-primary bg-primary/10"
        >
          <Home className="h-5 w-5" />
          <span className="text-xs font-medium">Discover</span>
        </NavLink>

        <NavLink
          to="/wishlist"
          className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          activeClassName="text-primary bg-primary/10"
        >
          <Heart className="h-5 w-5" />
          <span className="text-xs font-medium">Wishlist</span>
        </NavLink>

        <NavLink
          to="/profile"
          className="flex flex-col items-center gap-1 py-2 px-4 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
          activeClassName="text-primary bg-primary/10"
        >
          <User className="h-5 w-5" />
          <span className="text-xs font-medium">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};
