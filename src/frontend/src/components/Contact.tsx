import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-chart-1 to-chart-2 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? Reach out to our event coordinator
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-2xl p-8 border border-border hover:border-chart-1 transition-all duration-300 hover:shadow-lg hover:shadow-chart-1/20">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Event Coordinator</h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-chart-1/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-chart-1" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href="mailto:divyasri@gmail.com" className="text-foreground hover:text-chart-1 transition-colors">
                    divyasri@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-chart-1/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-chart-1" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href="tel:+917670936191" className="text-foreground hover:text-chart-1 transition-colors">
                    7670936191
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-chart-1/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-chart-1" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="text-foreground">Lab 402, IIT</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
