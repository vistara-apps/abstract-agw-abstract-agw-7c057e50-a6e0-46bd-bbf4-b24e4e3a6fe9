# Embrace - Nurturing Genuine Connections On-Chain

A production-ready relationship-building dApp built on Abstract Testnet with Abstract Global Wallet (AGW) integration.

## Features

- **On-Chain Authenticated Profiles**: Blockchain-verified identities linked to Abstract Global Wallet
- **Relationship Fortification Tools**: Interactive modules for deeper connections
- **Gasless Journaling**: Record relationship milestones on-chain without transaction fees
- **Conflict Resolution Guides**: Structured frameworks for healthy communication
- **Emotional Support**: Personalized content for resilience and self-love

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet (AGW)** for authentication
- **Wagmi v2** for blockchain interactions
- **Viem v2** for Ethereum utilities
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build for Production

```bash
npm run build
npm start
```

## Abstract Testnet Configuration

- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Block Explorer**: https://explorer.testnet.abs.xyz

## Key Features

### Abstract Global Wallet Integration

- Social login (Google, Apple, etc.)
- Email and passkey support
- Gasless transactions via account abstraction
- Cross-application smart contract wallet

### Scalability (100M+ Users)

- React Query for efficient data caching
- Optimized bundle size with dynamic imports
- Proper error boundaries and loading states
- SEO optimization with Next.js metadata

## Project Structure

```
embrace-agw-dapp/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main page (landing/dashboard)
│   ├── providers.tsx       # AGW and React Query providers
│   └── globals.css         # Global styles
├── components/
│   ├── LandingPage.tsx     # Landing page for non-authenticated users
│   ├── Dashboard.tsx       # Main dashboard with navigation
│   ├── ProfileSetup.tsx    # Profile creation form
│   ├── ProfileView.tsx     # User profile display
│   ├── RelationshipFeed.tsx # Relationship management
│   ├── ModulesView.tsx     # Fortification modules
│   └── JournalView.tsx     # Gasless journaling
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## License

MIT License - feel free to use this project as a template for your own Abstract dApps.

## Support

For issues or questions:
- Abstract Docs: https://docs.abs.xyz
- AGW Documentation: https://docs.abs.xyz/abstract-global-wallet
