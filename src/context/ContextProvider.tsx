'use client'

import { createAppKit } from '@reown/appkit/react'
import { networks, projectId, metadata, bitcoinAdapter, userSession } from '@/config'
import React, { type ReactNode } from 'react'
import { Connect } from '@stacks/connect-react';

// Create AppKit instance
createAppKit({
  adapters: [bitcoinAdapter],
  networks,
  metadata,
  projectId: projectId || 'b56e18d47c72ab683b10814fe9495694',
  themeMode: 'dark',
  features: {
    analytics: true, 
    email: false,
    socials: []
  },
  themeVariables: {
    '--w3m-accent': '#7c3aed', // Matching our Primary Violet
    '--w3m-border-radius-master': '1px'
  }
})

function ContextProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const authOptions = {
    appDetails: {
      name: "BrainGame",
      icon: typeof window !== 'undefined' ? window.location.origin + '/next.svg' : '/next.svg',
    },
    userSession,
  };

  if (!mounted) {
    return null; // or a loading spinner
  }

  return (
    <Connect authOptions={authOptions}>
      {children}
    </Connect>
  )
}

export default ContextProvider
