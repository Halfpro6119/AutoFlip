# AutoFlip - Flipping Business Automation Platform

A comprehensive web application to automate your flipping business from sourcing to fulfillment.

## Features

- **Inventory Hub**: Track items from source to sale with Kanban board
- **AI Listing Studio**: Generate optimized listings with AI
- **Multi-Platform Publisher**: List on multiple platforms simultaneously
- **Unified Inbox**: Manage messages from all platforms in one place
- **Product Locator**: Find profitable items near you
- **Collection Planner**: Optimize weekend pickup routes
- **Analytics Dashboard**: Track profits, ROI, and performance
- **Automation Control**: Smart automation with safety controls

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Forms**: React Hook Form + Zod

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database URL and API keys
```

3. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app              - Next.js app router pages
/components       - Reusable UI components
/lib              - Utilities and helpers
/prisma           - Database schema
/services         - Business logic and API services
/types            - TypeScript type definitions
/adapters         - Platform integration adapters
/ai               - AI service components
```

## Database Schema

See `/prisma/schema.prisma` for the complete database schema including:
- Users and authentication
- Items and inventory tracking
- Listings across platforms
- Messages and offers
- Appointments and tasks
- Sourcing opportunities
- Transactions and analytics

## Platform Integrations

The app supports integrations with:
- eBay
- Vinted
- Facebook Marketplace
- (More platforms can be added via adapters)

## License

MIT
