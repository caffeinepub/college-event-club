import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { PaymentMethod } from '../backend';

interface RegistrationData {
  name: string;
  email: string;
  phone: string;
  department: string;
  paymentMethod: PaymentMethod;
  transactionId: string;
}

export function useRegistration() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RegistrationData) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.register(
        data.name,
        data.email,
        data.phone,
        data.department,
        data.paymentMethod,
        data.transactionId
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['registrations'] });
    },
  });
}
