import { useState, useEffect, useCallback } from "react";
import { useLocation } from "react-router-dom";
import { SearchBar } from "@/components/SearchBar";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetail } from "@/components/ProductDetail";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { VoiceRecordingModal } from "@/components/VoiceRecordingModal";
import { PullToRefresh } from "@/components/PullToRefresh";
import { useToast } from "@/hooks/use-toast";
import heroGifts from "@/assets/hero-gifts.jpg";
import heroWishlist from "@/assets/hero-wishlist.jpg";
import melikeeLogo from "@/assets/melikee-logo.png";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
interface Product {
  id: string;
  image: string;
  title: string;
  price: string;
  store: string;
  description?: string;
  isWishlisted: boolean;
}
const Index = () => {
  const {
    toast
  } = useToast();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showVoiceModal, setShowVoiceModal] = useState(false);

  // Handle search query from navigation state (from FAB voice search)
  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
      // Clear the state to avoid re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);
  const [products, setProducts] = useState<Product[]>([{
    id: "1",
    image: product1,
    title: "Premium Wireless Headphones",
    price: "$299.99",
    store: "AudioTech",
    description: "Experience crystal-clear sound with active noise cancellation. Perfect for music lovers and professionals.",
    isWishlisted: false
  }, {
    id: "2",
    image: product2,
    title: "Luxury Watch",
    price: "$599.99",
    store: "TimeKeeper",
    description: "Elegant timepiece with automatic movement and sapphire crystal. A timeless accessory.",
    isWishlisted: false
  }, {
    id: "3",
    image: product3,
    title: "Designer Handbag",
    price: "$450.00",
    store: "Fashion House",
    description: "Genuine leather handbag with multiple compartments. Combines style with functionality.",
    isWishlisted: false
  }, {
    id: "4",
    image: product4,
    title: "Performance Running Shoes",
    price: "$159.99",
    store: "SportZone",
    description: "Lightweight and responsive running shoes with superior cushioning. Built for speed.",
    isWishlisted: false
  }, {
    id: "5",
    image: product5,
    title: "Smart Coffee Maker",
    price: "$179.99",
    store: "HomeEssentials",
    description: "Programmable coffee maker with app control. Wake up to fresh coffee every morning.",
    isWishlisted: false
  }, {
    id: "6",
    image: product6,
    title: "Bestseller Book Collection",
    price: "$89.99",
    store: "BookNest",
    description: "Curated collection of award-winning novels. Perfect for book enthusiasts.",
    isWishlisted: false
  }]);
  const handleToggleWishlist = (id: string) => {
    setProducts(products.map(p => p.id === id ? {
      ...p,
      isWishlisted: !p.isWishlisted
    } : p));
    const product = products.find(p => p.id === id);
    if (product) {
      toast({
        title: product.isWishlisted ? "Removed from wishlist" : "Added to wishlist",
        description: product.isWishlisted ? `${product.title} has been removed` : `${product.title} has been added to your wishlist`
      });
    }
    if (selectedProduct?.id === id) {
      setSelectedProduct({
        ...selectedProduct,
        isWishlisted: !selectedProduct.isWishlisted
      });
    }
  };
  const handleCameraClick = () => {
    toast({
      title: "Camera feature",
      description: "Take a photo to search for products"
    });
  };
  const handleBarcodeClick = () => {
    toast({
      title: "Barcode scanner",
      description: "Scan a barcode to find products"
    });
  };
  const handleVoiceClick = () => {
    setShowVoiceModal(true);
  };
  const handleVoiceTranscript = (text: string) => {
    setSearchQuery(text);
    toast({
      title: "Voice search",
      description: `Searching for "${text}"`
    });
  };
  const handleRefresh = useCallback(async () => {
    // Simulate a refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Shuffle products to show refresh effect
    setProducts(prev => [...prev].sort(() => Math.random() - 0.5));
    toast({
      title: "Refreshed",
      description: "Product listings have been updated"
    });
  }, [toast]);
  const filteredProducts = products.filter(product => product.title.toLowerCase().includes(searchQuery.toLowerCase()));
  return <PullToRefresh onRefresh={handleRefresh}>
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-lg mx-auto">
        {/* iOS-style Header with Background Image */}
        <div className="relative px-4 pt-6 pb-4 overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src={heroGifts} 
              alt="Header background" 
              className="w-full h-full object-cover"
            />
            {/* Glassmorphic overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background backdrop-blur-sm" />
          </div>
          
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse z-[1]" />
          <div className="absolute top-5 right-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse [animation-delay:1s] z-[1]" />
          
          {/* Profile Avatar - Top Right */}
          <div className="absolute top-6 right-4 z-20">
            <ProfileAvatar />
          </div>
          
          {/* Header Content */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-3 mt-2">
            {/* Logo with brand name */}
            <div className="relative">
              <div className="absolute inset-0 blur-xl bg-primary/20 animate-pulse" />
              <div className="relative bg-card/80 backdrop-blur-xl px-4 py-2.5 rounded-2xl shadow-lg border border-border/50 flex items-center gap-3">
                <img alt="MeLikee logo" className="h-12 w-12 opacity-80 animate-[bounce_1s_ease-in-out,fade-in_0.6s_ease-out]" src="/lovable-uploads/02ad487d-dda2-4e63-ab63-51cdf7f1fb93.png" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent tracking-tight animate-fade-in [animation-delay:0.3s] opacity-0 [animation-fill-mode:forwards]">
                  MeLikee
                </h1>
              </div>
            </div>
            
            {/* Tagline */}
            <p className="text-xs text-muted-foreground font-medium animate-fade-in [animation-delay:0.5s] opacity-0 [animation-fill-mode:forwards]">
              Discover and save your perfect gifts
            </p>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} onCameraClick={handleCameraClick} onBarcodeClick={handleBarcodeClick} onVoiceClick={handleVoiceClick} />

          <div>
            <h2 className="text-lg font-semibold mb-3">
              {searchQuery ? "Search Results" : "Discover"}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.map(product => <ProductCard key={product.id} {...product} onToggleWishlist={handleToggleWishlist} onClick={() => setSelectedProduct(product)} />)}
            </div>

            {filteredProducts.length === 0 && <div className="text-center py-12">
                <p className="text-muted-foreground">No products found</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Try a different search term
                </p>
              </div>}
          </div>
        </div>
      </div>

      <ProductDetail open={!!selectedProduct} onOpenChange={open => !open && setSelectedProduct(null)} product={selectedProduct} onToggleWishlist={handleToggleWishlist} />
      
      <VoiceRecordingModal open={showVoiceModal} onOpenChange={setShowVoiceModal} onTranscript={handleVoiceTranscript} />
    </div>
  </PullToRefresh>;
};
export default Index;