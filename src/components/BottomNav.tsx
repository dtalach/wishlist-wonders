import { Home, Heart, User, Plus, Camera, ScanBarcode, Mic, Search } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { haptics } from "@/lib/haptics";
import { useToast } from "@/hooks/use-toast";

export const BottomNav = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const handleFabClick = () => {
    haptics.medium();
    setShowQuickAdd(true);
  };

  const handleQuickAction = (actionLabel: string) => {
    haptics.light();
    setShowQuickAdd(false);
    
    toast({
      title: `${actionLabel} selected`,
      description: "This feature will be available soon!",
    });
  };

  const navItems = [
    { to: "/", icon: Home, label: "Discover" },
    { to: "/wishlist", icon: Heart, label: "Wishlist" },
    { to: "/profile", icon: User, label: "Profile" },
  ];

  const quickActions = [
    {
      icon: Camera,
      label: "Take Photo",
      description: "Capture a product image",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10 hover:bg-blue-500/20",
    },
    {
      icon: ScanBarcode,
      label: "Scan Barcode",
      description: "Scan product barcode",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10 hover:bg-purple-500/20",
    },
    {
      icon: Mic,
      label: "Voice Search",
      description: "Describe what you want",
      color: "text-rose-500",
      bgColor: "bg-rose-500/10 hover:bg-rose-500/20",
    },
    {
      icon: Search,
      label: "Manual Search",
      description: "Type to search products",
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10 hover:bg-emerald-500/20",
    },
  ];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50">
        <div className="relative max-w-lg mx-auto px-4">
          {/* Nav bar with notch */}
          <div className="relative bg-card/95 backdrop-blur-lg border-t border-border/50 shadow-lg rounded-t-3xl">
            <div className="flex justify-between items-center h-16 px-2">
              {/* Left nav items */}
              <div className="flex gap-2 flex-1 justify-start">
                {navItems.slice(0, 1).map(({ to, icon: Icon, label }) => {
                  const isActive = location.pathname === to;
                  
                  return (
                    <NavLink
                      key={to}
                      to={to}
                      className="relative flex flex-col items-center gap-1 py-2 px-6 rounded-2xl transition-all duration-300 text-muted-foreground hover:text-foreground group"
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-primary/10 rounded-2xl scale-100 transition-transform duration-300" />
                      )}
                      
                      <div className={`relative transition-all duration-300 ${
                        isActive ? "scale-110 -translate-y-0.5" : "group-hover:scale-105"
                      }`}>
                        <Icon 
                          className={`h-6 w-6 transition-all duration-300 ${
                            isActive ? "text-primary stroke-[2.5]" : ""
                          }`}
                        />
                        
                        {isActive && (
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary animate-pulse" />
                        )}
                      </div>

                      <span className={`relative text-xs font-medium transition-all duration-300 ${
                        isActive ? "text-primary font-semibold" : "text-muted-foreground"
                      }`}>
                        {label}
                      </span>
                    </NavLink>
                  );
                })}
              </div>

              {/* Center spacer for FAB */}
              <div className="w-20" />

              {/* Right nav items */}
              <div className="flex gap-2 flex-1 justify-end">
                {navItems.slice(1).map(({ to, icon: Icon, label }) => {
                  const isActive = location.pathname === to;
                  
                  return (
                    <NavLink
                      key={to}
                      to={to}
                      className="relative flex flex-col items-center gap-1 py-2 px-6 rounded-2xl transition-all duration-300 text-muted-foreground hover:text-foreground group"
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-primary/10 rounded-2xl scale-100 transition-transform duration-300" />
                      )}
                      
                      <div className={`relative transition-all duration-300 ${
                        isActive ? "scale-110 -translate-y-0.5" : "group-hover:scale-105"
                      }`}>
                        <Icon 
                          className={`h-6 w-6 transition-all duration-300 ${
                            isActive ? "text-primary stroke-[2.5]" : ""
                          }`}
                        />
                        
                        {isActive && (
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary animate-pulse" />
                        )}
                      </div>

                      <span className={`relative text-xs font-medium transition-all duration-300 ${
                        isActive ? "text-primary font-semibold" : "text-muted-foreground"
                      }`}>
                        {label}
                      </span>
                    </NavLink>
                  );
                })}
              </div>
            </div>

            {/* Notch for FAB */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-8 w-20 h-8 bg-card/95 backdrop-blur-lg rounded-t-full" />
            <div className="absolute left-1/2 -translate-x-1/2 -top-8 w-24 h-8">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/95 backdrop-blur-lg" />
            </div>
          </div>

          {/* Floating Action Button - integrated with notch */}
          <button
            onClick={handleFabClick}
            className="absolute left-1/2 -translate-x-1/2 -top-7 h-16 w-16 rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center group border-4 border-card/95"
          >
            <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            <Plus className="h-8 w-8 text-primary-foreground relative z-10 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>
      </nav>

      {/* Quick Add Dialog */}
      <Dialog open={showQuickAdd} onOpenChange={setShowQuickAdd}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Quick Add</DialogTitle>
            <DialogDescription>
              Choose how you'd like to add a product to your wishlist
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-2 gap-3 mt-4">
            {quickActions.map((action) => (
              <Button
                key={action.label}
                variant="outline"
                className={`h-auto flex-col gap-3 p-4 ${action.bgColor} border-border/50 hover:border-border transition-all duration-300 hover:scale-[1.02] active:scale-95`}
                onClick={() => handleQuickAction(action.label)}
              >
                <div className={`h-12 w-12 rounded-full ${action.bgColor} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                  <action.icon className={`h-6 w-6 ${action.color}`} />
                </div>
                <div className="text-center">
                  <div className="font-semibold text-sm">{action.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{action.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};
