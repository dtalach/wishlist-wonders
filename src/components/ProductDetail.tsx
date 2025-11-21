import { X, ExternalLink, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface ProductDetailProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: {
    id: string;
    image: string;
    title: string;
    price: string;
    store: string;
    description?: string;
    isWishlisted?: boolean;
  } | null;
  onToggleWishlist?: (id: string) => void;
}

export const ProductDetail = ({
  open,
  onOpenChange,
  product,
  onToggleWishlist,
}: ProductDetailProps) => {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 gap-0 max-h-[90vh] overflow-y-auto">
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-4 right-4 z-10 h-8 w-8 rounded-full"
          onClick={() => onOpenChange(false)}
        >
          <X className="h-4 w-4" />
        </Button>

        <div className="relative aspect-square bg-muted">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
              <Badge variant="secondary" className="mb-3">
                {product.store}
              </Badge>
              <p className="text-3xl font-bold text-primary">{product.price}</p>
            </div>
          </div>

          {product.description && (
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button
              className="flex-1 gap-2"
              onClick={() => onToggleWishlist?.(product.id)}
            >
              <Heart
                className={`h-4 w-4 ${
                  product.isWishlisted ? "fill-current" : ""
                }`}
              />
              {product.isWishlisted ? "In Wishlist" : "Add to Wishlist"}
            </Button>
            <Button variant="outline" size="icon">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
