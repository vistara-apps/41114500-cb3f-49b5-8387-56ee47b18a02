# WellnessBase

Personalized wellness, powered by AI, on Base.

## Features

- 🤖 **AI-Powered Plans**: Dynamic, personalized wellness strategies
- 👥 **Social Accountability**: Community challenges and progress sharing
- 🔒 **Token-Gated Content**: Premium resources via NFT ownership
- 🏆 **Onchain Achievements**: NFT badges for milestones and streaks

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet Integration**: OnchainKit, Coinbase Wallet
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with Coinbase theme

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` from `.env.local.example` and add your API keys

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Base Mini App Integration

This app is built as a Farcaster Mini App with full Base blockchain integration:

- **Chain ID**: 8453 (Base Mainnet)
- **Testnet Chain ID**: 84532 (Base Sepolia)
- **Manifest**: `public/.well-known/farcaster.json`

## Environment Variables

- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
- `NEXT_PUBLIC_CHAIN_ID`: Base chain ID (8453)
- `NEXT_PUBLIC_RPC_URL`: Base RPC endpoint

## Deployment

Deploy to Vercel or any Next.js-compatible platform:

```bash
npm run build
npm start
```

## License

MIT
