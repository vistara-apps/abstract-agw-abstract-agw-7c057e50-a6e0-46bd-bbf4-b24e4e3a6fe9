'use client';

import { AbstractWalletProvider } from '@abstract-foundation/agw-react';
import { abstractTestnet } from 'viem/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { type ReactNode } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      refetchOnWindowFocus: false,
    },
  },
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AbstractWalletProvider chain={abstractTestnet}>
        {children}
      </AbstractWalletProvider>
    </QueryClientProvider>
  );
}
