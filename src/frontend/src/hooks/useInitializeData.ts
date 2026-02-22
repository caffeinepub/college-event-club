import { useEffect } from 'react';
import { useActor } from './useActor';
import { useQueryClient } from '@tanstack/react-query';

// This hook initializes the backend with sample data on first load
export function useInitializeData() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!actor) return;

    const initializeData = async () => {
      try {
        // Check if events already exist
        const existingEvents = await actor.getEvents();
        
        if (existingEvents.length === 0) {
          // Add sample events
          await actor.addEvent(
            'Tech Innovation Summit',
            'March 15, 2026',
            'Join us for an exciting day of technology talks, workshops, and networking with industry leaders. Learn about the latest trends in AI, blockchain, and cloud computing.',
            '/assets/generated/event-poster-1.dim_600x800.png'
          );

          await actor.addEvent(
            'Cultural Night 2026',
            'March 22, 2026',
            'Experience the diversity of our campus through music, dance, and food from around the world. A celebration of cultures and traditions.',
            '/assets/generated/event-poster-2.dim_600x800.png'
          );

          await actor.addEvent(
            'Startup Pitch Competition',
            'March 29, 2026',
            'Showcase your entrepreneurial ideas and compete for prizes. Network with investors and mentors who can help bring your vision to life.',
            '/assets/generated/event-poster-3.dim_600x800.png'
          );

          // Invalidate events query to refetch
          queryClient.invalidateQueries({ queryKey: ['events'] });
        }

        // Check if gallery images exist
        const existingGallery = await actor.getGallery();
        
        if (existingGallery.length === 0) {
          // Add sample gallery images
          await actor.addGalleryImage('/assets/generated/gallery-1.dim_800x600.png');
          await actor.addGalleryImage('/assets/generated/gallery-2.dim_800x600.png');
          await actor.addGalleryImage('/assets/generated/gallery-3.dim_800x600.png');
          await actor.addGalleryImage('/assets/generated/gallery-4.dim_800x600.png');

          // Invalidate gallery query to refetch
          queryClient.invalidateQueries({ queryKey: ['gallery'] });
        }
      } catch (error) {
        console.error('Failed to initialize data:', error);
      }
    };

    initializeData();
  }, [actor, queryClient]);
}
