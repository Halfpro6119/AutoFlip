# AutoFlip Setup Guide

## Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or cloud)
- npm or yarn package manager

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy the example environment file and fill in your values:

```bash
cp .env.example .env
```

Edit `.env` and configure:

- **DATABASE_URL**: Your PostgreSQL connection string
  - Example: `postgresql://user:password@localhost:5432/autoflip?schema=public`
- **NEXTAUTH_SECRET**: Generate a random secret (for future auth)
- **OPENAI_API_KEY**: Your OpenAI API key for AI features (optional for now)

### 3. Set Up Database

Generate Prisma client and push schema to database:

```bash
npx prisma generate
npx prisma db push
```

(Optional) Open Prisma Studio to view/edit data:

```bash
npx prisma studio
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app                    # Next.js app router pages
  /api                  # API routes
  /inventory            # Inventory page
  /sourcing             # Sourcing page
  /inbox                # Inbox page
  /settings             # Settings page
  /listing-studio       # AI Listing Studio
  /collection-planner   # Collection planner
  /analytics            # Analytics dashboard
  /automation           # Automation control

/components             # React components
  /ui                   # Reusable UI components (shadcn/ui)
  /inventory            # Inventory-related components
  /sourcing             # Sourcing components
  /inbox                # Inbox components
  /listing-studio       # Listing studio components
  /analytics            # Analytics components
  /automation           # Automation components

/lib                    # Utilities and helpers
  /prisma.ts           # Prisma client singleton
  /utils.ts            # Utility functions

/prisma                 # Database schema
  /schema.prisma       # Prisma schema definition

/adapters              # Platform integration adapters
  /base                # Base adapter class
  /ebay                # eBay adapter
  /vinted              # Vinted adapter
  /facebook            # Facebook Marketplace adapter

/ai                    # AI service components
  /services            # AI service implementations
    /listingWriter.ts  # Generate listings
    /priceEstimator.ts # Estimate prices
    /messageBrain.ts   # Generate replies
    /dealScorer.ts     # Score deals

/types                 # TypeScript type definitions
```

## Key Features Implemented

### ✅ Core Modules

1. **Inventory Hub** - Kanban board tracking items through statuses
2. **AI Listing Studio** - Generate optimized listings with AI
3. **Multi-Platform Publisher** - Publish to multiple platforms
4. **Unified Inbox** - View messages from all platforms
5. **Sourcing Feed** - Find profitable items near you
6. **Collection Planner** - Plan weekend pickup routes
7. **Analytics Dashboard** - Track profits and performance
8. **Automation Control** - Configure automation rules

### ✅ Database Schema

Complete Prisma schema with:
- Users and authentication
- Items and inventory tracking
- Listings across platforms
- Messages and offers
- Appointments and tasks
- Sourcing opportunities
- Transactions
- Automation rules

### ✅ Platform Adapters

Adapter pattern for platform integrations:
- eBay adapter (structure ready)
- Vinted adapter (structure ready)
- Facebook Marketplace adapter (structure ready)

### ✅ AI Services

AI service components (ready for API integration):
- Listing Writer
- Price Estimator
- Message Brain
- Deal Scorer

## Next Steps

### Immediate TODOs

1. **Authentication**: Set up NextAuth.js or similar for user authentication
2. **Platform APIs**: Implement actual API integrations for eBay, Vinted, Facebook
3. **AI Integration**: Connect AI services to OpenAI/Anthropic APIs
4. **File Upload**: Set up image upload and storage (Cloudinary, AWS S3, etc.)
5. **Real-time Updates**: Add WebSocket or polling for messages/offers
6. **Map Integration**: Integrate Google Maps or Mapbox for collection planner

### Platform API Setup

#### eBay
- Sign up for eBay Developer Program
- Get App ID, Dev ID, Cert ID
- Set up OAuth flow
- Implement Trading API or Sell API calls

#### Vinted
- Check if Vinted has public API (may need manual-assist mode)
- If available, implement OAuth and API calls
- Otherwise, use "copy/paste" mode with generated listings

#### Facebook Marketplace
- Set up Facebook App
- Get Graph API access token
- Implement Marketplace API calls
- Set up Messenger API for messages

### AI Integration

1. **OpenAI Setup**:
   - Get API key from OpenAI
   - Update AI services to use OpenAI API
   - Implement proper error handling

2. **Alternative**: Use Anthropic Claude API

### Testing

1. Set up Jest or Vitest for unit tests
2. Add integration tests for API routes
3. Test platform adapters with mock data

## Development Tips

- Use Prisma Studio to view/edit database: `npx prisma studio`
- Check database migrations: `npx prisma migrate dev`
- View API routes at `/api/*`
- All components use TypeScript for type safety

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Set up PostgreSQL database (Vercel Postgres or external)
5. Deploy!

### Other Platforms

- Railway
- Render
- AWS/GCP/Azure

Make sure to:
- Set up production database
- Configure environment variables
- Set up file storage for images
- Configure CORS if needed

## Support

For issues or questions, check:
- Prisma docs: https://www.prisma.io/docs
- Next.js docs: https://nextjs.org/docs
- Platform API docs (eBay, Vinted, Facebook)
