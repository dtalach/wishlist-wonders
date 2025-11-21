import { ReactNode } from "react";
import { useLocation } from "react-router-dom";

interface PageTransitionProps {
  children: ReactNode;
}

const routeOrder = ["/", "/wishlist", "/profile"];

export const PageTransition = ({ children }: PageTransitionProps) => {
  const location = useLocation();
  const currentIndex = routeOrder.indexOf(location.pathname);
  
  // Determine animation direction based on previous location
  const getAnimationClass = () => {
    const prevPath = location.state?.from || "/";
    const prevIndex = routeOrder.indexOf(prevPath);
    
    if (prevIndex < currentIndex) {
      return "animate-[slide-in-right_0.3s_ease-out]";
    } else if (prevIndex > currentIndex) {
      return "animate-[slide-in-left_0.3s_ease-out]";
    }
    return "animate-fade-in";
  };

  return (
    <div className={getAnimationClass()}>
      {children}
    </div>
  );
};
