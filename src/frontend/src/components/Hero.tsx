import { Calendar, MapPin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/quiz-banner.dim_1200x400.png"
          alt="Quiz Competition Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 bg-gradient-to-r from-chart-1 via-chart-2 to-chart-1 bg-clip-text text-transparent">
          Department Quiz Competition
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-2">
          IIT - Indian Institute of Technology
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4 mt-8 text-foreground/80">
          <div className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
            <Calendar className="w-5 h-5 text-chart-1" />
            <span className="text-sm md:text-base">3 Rounds Competition</span>
          </div>
          <div className="flex items-center gap-2 bg-card/50 backdrop-blur-sm px-4 py-2 rounded-full border border-border">
            <MapPin className="w-5 h-5 text-chart-1" />
            <span className="text-sm md:text-base">Lab 402, IIT</span>
          </div>
        </div>

        <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Test your knowledge and compete for exciting prizes in this thrilling quiz competition
        </p>
      </div>
    </section>
  );
}
