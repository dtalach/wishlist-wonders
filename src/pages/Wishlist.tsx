import { useState } from "react";
import { Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductDetail } from "@/components/ProductDetail";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import melikeeLogo from "@/assets/melikee-logo.png";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";

interface WishlistItem {
  id: string;
  image: string;
  title: string;
  price: string;
  store: string;
  description?: string;
  isWishlisted: boolean;
}

const Wishlist = () => {
  const [selectedProduct, setSelectedProduct] = useState<WishlistItem | null>(null);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([
    {
      id: "1",
      image: product1,
      title: "Premium Wireless Headphones",
      price: "$299.99",
      store: "AudioTech",
      description: "High-quality wireless headphones with noise cancellation and premium sound quality.",
      isWishlisted: true,
    },
    {
      id: "2",
      image: product2,
      title: "Luxury Watch",
      price: "$599.99",
      store: "TimeKeeper",
      description: "Elegant timepiece with automatic movement and sapphire crystal.",
      isWishlisted: true,
    },
  ]);

  const handleRemoveItem = (id: string) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-lg mx-auto">
        {/* iOS-style Header with Gradient */}
        <div className="relative px-4 pt-6 pb-4 bg-gradient-to-b from-primary/5 via-background/50 to-background">
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-5 right-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse [animation-delay:1s]" />
          
          {/* Profile Avatar - Top Right */}
          <div className="absolute top-6 right-4 z-20">
            <ProfileAvatar />
          </div>
          
          {/* Header Content */}
          <div className="relative z-10 flex flex-col items-center text-center space-y-3 mt-2">
            {/* Logo with enhanced effects */}
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-primary/20 animate-pulse" />
              <div className="relative bg-card/80 backdrop-blur-xl p-2.5 rounded-2xl shadow-lg border border-border/50">
                <img 
                  src={melikeeLogo} 
                  alt="MeLikee logo" 
                  className="h-12 w-12 animate-fade-in"
                />
              </div>
            </div>
            
            {/* Brand text */}
            <div className="space-y-1 animate-fade-in">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent tracking-tight">
                My Wishlist
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                {wishlistItems.length} {wishlistItems.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4">
          {wishlistItems.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-2">Your wishlist is empty</p>
              <p className="text-sm text-muted-foreground">
                Start adding items you love!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 bg-card rounded-lg p-3 border border-border hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-24 h-24 rounded-md overflow-hidden bg-muted flex-shrink-0 cursor-pointer"
                    onClick={() => setSelectedProduct(item)}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-semibold text-sm line-clamp-2 mb-1 cursor-pointer hover:text-primary"
                      onClick={() => setSelectedProduct(item)}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">{item.store}</p>
                    <p className="font-bold text-primary">{item.price}</p>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                    <Button size="icon" variant="ghost" className="h-8 w-8">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <ProductDetail
        open={!!selectedProduct}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
        product={selectedProduct}
        onToggleWishlist={handleToggleWishlist}
      />
    </div>
  );
};

export default Wishlist;
