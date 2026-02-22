import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';

export function useGallery() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['gallery'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getGallery();
    },
    enabled: !!actor && !isFetching,
  });
}
