import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InputField } from "../UI/InputField";
import { toast } from "@/hooks/use-toast";
import { Mail } from "lucide-react";

export const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Subscribed successfully!",
        description: "You'll receive our latest updates and exclusive offers.",
      });
      setEmail("");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-6">
          <Mail className="w-12 h-12 mx-auto mb-4 text-rose-gold" />
          <h3 className="text-2xl font-bold mb-2 text-white">
            Stay in the Loop
          </h3>
          <p className="text-white/70">
            Subscribe to our newsletter for exclusive updates, styling tips, and early access to new collections.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-rose-gold"
            required
          />
          <Button
            type="submit"
            variant="rose"
            size="lg"
            disabled={isLoading}
            className="whitespace-nowrap"
          >
            {isLoading ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>

        <p className="text-xs text-white/50 mt-4">
          By subscribing, you agree to our Privacy Policy and Terms of Service.
        </p>
      </div>
    </div>
  );
};