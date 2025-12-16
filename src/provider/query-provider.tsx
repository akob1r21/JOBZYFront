'use client';
import { ReactNode, useState } from 'react';
import { getQueryClient } from './query-client';
import { QueryClientProvider, hydrate } from '@tanstack/react-query'; // Импортируем hydrate
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { DehydratedState } from '@tanstack/react-query';

interface QueryProviderProps {
  children: ReactNode;
  dehydratedState?: DehydratedState; 
}

export default function QueryProvider({ children, dehydratedState }: QueryProviderProps) {
  const [queryClient] = useState(() => {
    const client = getQueryClient();
    if (dehydratedState) {
      hydrate(client, dehydratedState);
    }
    return client;
  });

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}