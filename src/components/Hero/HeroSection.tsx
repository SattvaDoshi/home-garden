import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2158&q=80" 
          alt="Modern Minimal Garden Space" 
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-8xl font-light mb-8 tracking-wide">
          Home
          <span className="block font-extralight text-white/80">
            & Garden
          </span>
        </h1>
        
        <p className="text-lg md:text-xl mb-12 text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
          Curated essentials for the modern home. 
          Minimalist design meets functional beauty.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Link to="/products">
            <Button 
              className="bg-white text-black border-2 border-white font-light px-12 py-6 text-lg "
            >
              EXPLORE
            </Button>
          </Link>
          <Link to="/new">
            <Button 
              variant="outline" 
              className="border-2 border-white bg-transparent hover:bg-white hover:text-black font-light px-12 py-6 text-lg tracking-wide transition-all duration-300"
            >
              NEW ARRIVALS
            </Button>
          </Link>
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10">
        <div className="w-px h-16 bg-white/50">
          <div className="w-px h-4 bg-white animate-pulse" />
        </div>
      </div>
    </section>
  );
};
