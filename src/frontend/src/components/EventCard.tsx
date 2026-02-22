import { Calendar, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { Event } from '../backend';

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const [showRegistration, setShowRegistration] = useState(false);

  const handleRegister = () => {
    setShowRegistration(true);
    // Scroll to registration section
    const registrationSection = document.getElementById('registration');
    if (registrationSection) {
      registrationSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-chart-1 transition-all duration-300 hover:shadow-xl hover:shadow-chart-1/20 hover:-translate-y-1">
      {/* Event Poster */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={event.posterUrl}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent"></div>
      </div>

      {/* Event Details */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-chart-1 transition-colors">
          {event.title}
        </h3>

        <div className="flex items-center gap-2 text-muted-foreground mb-4">
          <Calendar className="w-4 h-4 text-chart-1" />
          <span className="text-sm">{event.date}</span>
        </div>

        <p className="text-muted-foreground mb-6 line-clamp-3">
          {event.description}
        </p>

        <Button
          onClick={handleRegister}
          className="w-full bg-gradient-to-r from-chart-1 to-chart-2 hover:from-chart-1/90 hover:to-chart-2/90 text-white font-semibold"
        >
          Register Now
        </Button>
      </div>
    </div>
  );
}
