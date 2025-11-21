import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  id: string;
  image: string;
  title: string;
  price: string;
  store: string;
  isWishlisted?: boolean;
  onToggleWishlist?: (id: string) => void;
  onClick?: () => void;
}

export const ProductCard = ({
  id,
  image,
  title,
  price,
  store,
  isWishlisted = false,
  onToggleWishlist,
  onClick,
}: ProductCardProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div
      className="group relative overflow-hidden rounded-lg bg-card cursor-pointer transition-all duration-300 hover:shadow-lg"
      onClick={onClick}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={image}
          alt={title}
          className={cn(
            "h-full w-full object-cover transition-all duration-500 group-hover:scale-105",
            imageLoaded ? "opacity-100" : "opacity-0"
          )}
          onLoad={() => setImageLoaded(true)}
        />
        
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2 h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist?.(id);
          }}
        >
          {isWishlisted ? (
            <Heart className="h-4 w-4 fill-destructive text-destructive" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </Button>
      </div>

      <div className="p-3">
        <h3 className="font-medium text-sm line-clamp-2 mb-1 text-foreground">
          {title}
        </h3>
        <p className="text-xs text-muted-foreground mb-2">{store}</p>
        <p className="font-semibold text-primary">{price}</p>
      </div>
    </div>
  );
};
