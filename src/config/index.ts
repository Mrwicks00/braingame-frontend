import { bitcoin, bitcoinTestnet } from '@reown/appkit/networks'
import type { AppKitNetwork } from '@reown/appkit/networks'
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin'
import { AppConfig, UserSession } from '@stacks/connect';

// Get projectId from environment variables
export const projectId = process.env.NEXT_PUBLIC_PROJECT_ID

if (!projectId) {
  // Use a placeholder for development if not set, but warn
  console.warn('Project ID is not defined')
}

// Metadata is optional
export const metadata = {
  name: 'BrainGame',
  description: 'Test your knowledge on Stacks',
  url: 'https://braingame.app', // placeholder
  icons: ['https://avatars.githubusercontent.com/u/179229932']
}

export const networks = [bitcoin, bitcoinTestnet] as [AppKitNetwork, ...AppKitNetwork[]]

// Set up Bitcoin Adapter
export const bitcoinAdapter = new BitcoinAdapter({
  projectId: projectId || 'b56e18d47c72ab683b10814fe9495694' // Using a placeholder/demo ID often works for testing UI
})

// Stacks Configuration
const appConfig = new AppConfig(['store_write', 'publish_data']);

// Instantiate UserSession safely - only on client side to avoid localStorage errors
export const userSession = typeof window !== 'undefined'
  ? new UserSession({ appConfig })
  : undefined as unknown as UserSession;
