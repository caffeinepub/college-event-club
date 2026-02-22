import { Brain, Target, Trophy } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Competition Format
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-chart-1 to-chart-2 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <p className="text-lg md:text-xl text-muted-foreground text-center mb-12 leading-relaxed">
            Our department quiz competition is designed to challenge your knowledge across multiple domains. 
            The competition consists of three exciting rounds, each testing different aspects of your expertise 
            and quick thinking abilities.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-2xl bg-card/50 border border-border hover:border-chart-1 transition-all duration-300 hover:shadow-lg hover:shadow-chart-1/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chart-1/10 flex items-center justify-center">
                <Brain className="w-8 h-8 text-chart-1" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Round 1: Prelims</h3>
              <p className="text-muted-foreground">
                Written preliminary round covering general knowledge and technical concepts
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-card/50 border border-border hover:border-chart-2 transition-all duration-300 hover:shadow-lg hover:shadow-chart-2/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chart-2/10 flex items-center justify-center">
                <Target className="w-8 h-8 text-chart-2" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Round 2: Rapid Fire</h3>
              <p className="text-muted-foreground">
                Fast-paced buzzer round testing your speed and accuracy under pressure
              </p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-card/50 border border-border hover:border-chart-3 transition-all duration-300 hover:shadow-lg hover:shadow-chart-3/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-chart-3/10 flex items-center justify-center">
                <Trophy className="w-8 h-8 text-chart-3" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Round 3: Finals</h3>
              <p className="text-muted-foreground">
                Ultimate showdown with challenging questions to determine the champion
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
