import { Trophy, Award } from 'lucide-react';

export default function PrizeSection() {
  return (
    <section id="prizes" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Prize Distribution
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-chart-1 to-chart-2 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Compete for exciting cash prizes and recognition
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* First Prize */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-chart-1 to-chart-2 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-card rounded-2xl p-8 border-2 border-chart-1 hover:border-chart-2 transition-all duration-300 hover:shadow-2xl hover:shadow-chart-1/30">
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-chart-1 to-chart-2 flex items-center justify-center shadow-lg">
                    <Trophy className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2 text-foreground">1st Place</h3>
                  <div className="text-5xl font-bold bg-gradient-to-r from-chart-1 to-chart-2 bg-clip-text text-transparent mb-2">
                    ₹1,500
                  </div>
                  <p className="text-muted-foreground">
                    Winner takes home the grand prize and bragging rights
                  </p>
                </div>
              </div>
            </div>

            {/* Second Prize */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-chart-2 to-chart-3 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-card rounded-2xl p-8 border-2 border-chart-2 hover:border-chart-3 transition-all duration-300 hover:shadow-2xl hover:shadow-chart-2/30">
                <div className="flex justify-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-chart-2 to-chart-3 flex items-center justify-center shadow-lg">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-2 text-foreground">2nd Place</h3>
                  <div className="text-5xl font-bold bg-gradient-to-r from-chart-2 to-chart-3 bg-clip-text text-transparent mb-2">
                    ₹700
                  </div>
                  <p className="text-muted-foreground">
                    Runner-up receives a well-deserved reward
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Prize Icon */}
          <div className="flex justify-center mt-12">
            <img
              src="/assets/generated/prize-icon.dim_200x200.png"
              alt="Prize Icon"
              className="w-32 h-32 opacity-50 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
