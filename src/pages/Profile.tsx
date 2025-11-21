import { useState } from "react";
import { Share2, Copy, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import melikeeLogo from "@/assets/melikee-logo.png";

const Profile = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    aboutMe: "",
    sizes: "",
    preferences: "",
  });

  const shareableLink = "https://wishly.app/share/your-unique-id";

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    toast({
      title: "Link copied!",
      description: "Your wishlist link has been copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Wishlist",
          text: "Check out my wishlist!",
          url: shareableLink,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="max-w-lg mx-auto">
        {/* iOS-style Header with Gradient */}
        <div className="relative px-4 pt-6 pb-4 bg-gradient-to-b from-primary/5 via-background/50 to-background">
          {/* Decorative gradient orbs */}
          <div className="absolute top-0 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute top-5 right-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl animate-pulse [animation-delay:1s]" />
          
          {/* Back Button - Top Left */}
          <div className="absolute top-6 left-4 z-20">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="h-10 w-10 rounded-full bg-card/80 backdrop-blur-xl hover:bg-card/90 border border-border/50"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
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
                Profile
              </h1>
              <p className="text-xs text-muted-foreground font-medium">
                Personalize your wishlist
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>
                Tell others about yourself and your preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={profile.firstName}
                    onChange={(e) =>
                      setProfile({ ...profile, firstName: e.target.value })
                    }
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={profile.lastName}
                    onChange={(e) =>
                      setProfile({ ...profile, lastName: e.target.value })
                    }
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="aboutMe">About Me</Label>
                <Textarea
                  id="aboutMe"
                  value={profile.aboutMe}
                  onChange={(e) =>
                    setProfile({ ...profile, aboutMe: e.target.value })
                  }
                  placeholder="Tell us a little about yourself..."
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sizes">Sizes</Label>
                <Input
                  id="sizes"
                  value={profile.sizes}
                  onChange={(e) =>
                    setProfile({ ...profile, sizes: e.target.value })
                  }
                  placeholder="Shirt: M, Shoes: 10, etc."
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="preferences">Preferences</Label>
                <Textarea
                  id="preferences"
                  value={profile.preferences}
                  onChange={(e) =>
                    setProfile({ ...profile, preferences: e.target.value })
                  }
                  placeholder="Colors, styles, brands you prefer..."
                  rows={3}
                />
              </div>

              <Button className="w-full">Save Profile</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Share Your Wishlist</CardTitle>
              <CardDescription>
                Create a shareable link for friends and family
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input value={shareableLink} readOnly className="flex-1" />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={handleCopyLink}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-primary" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
              
              <Button className="w-full gap-2" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
                Share Wishlist
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                Anyone with this link can view your wishlist without logging in
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;
