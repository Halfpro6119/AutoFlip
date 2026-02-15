# AutoFlip - Project Overview

## 🎯 Project Summary

AutoFlip is a comprehensive web application designed to automate and streamline a flipping business from sourcing items to fulfillment. The application provides AI-powered listing generation, multi-platform publishing, unified messaging, intelligent sourcing, and complete inventory management.

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI (shadcn/ui)
- **Forms**: React Hook Form + Zod validation

### Key Design Patterns
- **Adapter Pattern**: Platform integrations (eBay, Vinted, Facebook)
- **Service Layer**: AI services for listing, pricing, messaging, scoring
- **Component-Based**: Reusable UI components
- **API Routes**: RESTful API endpoints

## 📦 Core Modules

### 1. Inventory Hub ✅
- Kanban board with status tracking
- Item detail views
- Cost and profit tracking
- Storage location management
- Status flow: Draft → Sourcing → Collected → Cleaned → Listed → Negotiation → Sold → Completed

### 2. AI Listing Studio ✅
- Photo upload and management
- AI-generated titles and descriptions
- Platform-specific optimization
- Pricing suggestions (quick sale / balanced / max profit)
- Category and keyword suggestions

### 3. Multi-Platform Publisher ✅
- Select multiple platforms
- Preview listings per platform
- Batch publishing
- Sync guard (auto-delist when sold elsewhere)

### 4. Unified Inbox ✅
- Messages from all platforms in one view
- Thread-based organization
- Offer tracking
- AI reply suggestions (ready for integration)

### 5. Sourcing Feed ✅
- Opportunity discovery
- Profit scoring
- Distance filtering
- Free vs paid filtering
- Auto-message capabilities

### 6. Collection Planner ✅
- Weekend route optimization
- Pickup scheduling
- Location notes (parking, gate codes)
- Collection confirmation

### 7. Analytics Dashboard ✅
- Profit tracking (monthly/weekly)
- ROI calculations
- Best categories/platforms
- Time-to-sell metrics
- Performance insights

### 8. Automation Control ✅
- Auto-reply toggle
- Auto-negotiate toggle
- Auto-source toggle
- Safety settings (price floors, discounts, distance limits)
- Approval requirements

## 🗄️ Database Schema

Complete Prisma schema with 12+ models:
- Users & Authentication
- Availability Rules
- Platform Accounts
- Items & Photos
- Listings
- Messages
- Offers
- Appointments
- Sourcing Opportunities
- Tasks
- Transactions
- Automation Rules

## 🔌 Platform Integrations

### Adapter Structure
- Base adapter with common interface
- Platform-specific implementations:
  - eBay Adapter
  - Vinted Adapter
  - Facebook Marketplace Adapter

### Integration Status
- ✅ Structure ready
- ⏳ API implementations pending
- ⏳ OAuth flows pending
- ⏳ Manual-assist mode for platforms without APIs

## 🤖 AI Services

### 1. Listing Writer
- Generates optimized titles
- Creates platform-specific descriptions
- Suggests categories and keywords
- Multiple title variants

### 2. Price Estimator
- Market-based pricing
- Platform fee calculations
- Quick sale / balanced / max profit modes
- Minimum acceptable price suggestions

### 3. Message Brain
- Intent classification
- Reply generation
- Action suggestions (schedule/counter/accept/decline)
- Context-aware responses

### 4. Deal Scorer
- Profit estimation
- Risk flagging
- Time-to-sell likelihood
- ROI calculations

## 📱 User Interface

### Navigation
- Bottom navigation (mobile-first)
- Home, Inventory, Sourcing, Inbox, Settings

### Key Screens
- Home Dashboard (tasks, alerts, profit snapshot)
- Inventory Kanban Board
- AI Listing Studio
- Multi-Platform Publisher
- Unified Inbox
- Sourcing Feed
- Collection Planner
- Analytics Dashboard
- Automation Control
- Settings

## 🔐 Security & Safety

- Approval mode for AI actions
- Safe meeting location rules
- Rate limiting (ready for implementation)
- Audit logging (structure ready)
- Price floor protection
- Discount limits

## 🚀 Getting Started

See [SETUP.md](./SETUP.md) for detailed installation instructions.

Quick start:
```bash
npm install
cp .env.example .env
# Edit .env with your database URL
npx prisma generate
npx prisma db push
npm run dev
```

## 📋 Next Steps

### High Priority
1. **Authentication**: Implement NextAuth.js
2. **Platform APIs**: Connect to eBay/Vinted/Facebook APIs
3. **AI Integration**: Connect to OpenAI/Anthropic
4. **File Upload**: Set up image storage
5. **Real-time**: WebSocket for messages/offers

### Medium Priority
1. **Map Integration**: Google Maps/Mapbox for collection planner
2. **Email Notifications**: Set up email service
3. **Testing**: Unit and integration tests
4. **Error Handling**: Comprehensive error handling
5. **Loading States**: Better loading indicators

### Low Priority
1. **Mobile App**: React Native version
2. **Advanced Analytics**: More detailed reports
3. **Bulk Operations**: Bulk listing, bulk pricing
4. **Templates**: Save listing templates
5. **Export**: CSV/PDF exports

## 📊 Current Status

### Completed ✅
- Project structure and setup
- Database schema
- Core UI components
- All major modules (UI)
- Platform adapter structure
- AI service structure
- API route structure

### In Progress ⏳
- Platform API integrations
- AI API integrations
- Authentication
- File upload

### Planned 📅
- Real-time updates
- Map integration
- Advanced analytics
- Mobile optimization

## 🎨 Design Principles

- **Mobile-First**: Responsive design prioritizing mobile experience
- **Type Safety**: Full TypeScript coverage
- **Modular**: Clear separation of concerns
- **Extensible**: Easy to add new platforms/features
- **User Control**: Always allow manual override
- **Safety First**: Approval modes and limits

## 📝 Notes

- Mock data is used throughout for demonstration
- Replace with real API calls when integrations are ready
- All AI services have mock implementations ready for API integration
- Platform adapters follow consistent interface for easy extension

## 🤝 Contributing

This is a foundational structure. To extend:

1. Add new platforms: Create adapter in `/adapters`
2. Add new AI features: Extend services in `/ai/services`
3. Add new pages: Create in `/app` with components in `/components`
4. Add new API routes: Create in `/app/api`

## 📄 License

MIT
