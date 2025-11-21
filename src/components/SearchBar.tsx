import { Camera, Mic, Search, ScanBarcode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onCameraClick?: () => void;
  onBarcodeClick?: () => void;
  onVoiceClick?: () => void;
}

export const SearchBar = ({
  value,
  onChange,
  onCameraClick,
  onBarcodeClick,
  onVoiceClick,
}: SearchBarProps) => {
  return (
    <div className="w-full space-y-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for gifts..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 pr-4 h-12 rounded-full bg-muted/50 border-none focus-visible:ring-ring"
        />
      </div>
      
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2 transition-all duration-200 active:scale-95 hover:scale-105"
          onClick={onCameraClick}
        >
          <Camera className="h-4 w-4 transition-transform duration-200 active:rotate-12" />
          <span>Camera</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2 transition-all duration-200 active:scale-95 hover:scale-105"
          onClick={onBarcodeClick}
        >
          <ScanBarcode className="h-4 w-4 transition-transform duration-200 active:rotate-12" />
          <span>Barcode</span>
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 gap-2 transition-all duration-200 active:scale-95 hover:scale-105"
          onClick={onVoiceClick}
        >
          <Mic className="h-4 w-4 transition-transform duration-200 active:scale-110" />
          <span>Voice</span>
        </Button>
      </div>
    </div>
  );
};
