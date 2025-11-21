import { User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { haptics } from "@/lib/haptics";

export const ProfileAvatar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isProfilePage = location.pathname === "/profile";

  const handleClick = () => {
    haptics.light();
    navigate("/profile");
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleClick}
      className={`h-10 w-10 rounded-full transition-all duration-300 hover:scale-105 ${
        isProfilePage ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
      }`}
    >
      <Avatar className="h-9 w-9">
        <AvatarFallback className="bg-primary/10 text-primary">
          <User className="h-5 w-5" />
        </AvatarFallback>
      </Avatar>
    </Button>
  );
};
