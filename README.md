# Bank Rewards CES Portal - Angular Frontend

A premium Angular 17 frontend application for the Bank Reward Redemption System used by Customer Executive Support (CES) users.

## Features

- 🏠 **Beautiful Landing Page** - Premium banking-themed home page with animations
- 🔐 **Login System** - JWT-ready authentication with role-based access
- 📊 **Dashboard** - Comprehensive dashboard with stats and quick actions
- 👥 **Customer Management** - Manage customers with auto type classification
- 💳 **Credit Card Management** - Handle multiple cards per customer
- 📈 **Transaction Processing** - Generate and view transactions
- 🎁 **Reward System** - Calculate and process reward points
- 🛍️ **Reward Catalog** - 6 categories with 28+ reward items
- 🛒 **Cart & Redemption** - Full cart system with redemption history

## Technology Stack

- **Framework**: Angular 17 (Standalone Components)
- **Styling**: SCSS with CSS Custom Properties
- **Routing**: Angular Router with lazy loading
- **HTTP**: Angular HttpClient (ready for API integration)
- **Animations**: CSS animations and transitions

## Project Structure

```
bank-rewards-frontend/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/           # Landing page
│   │   │   ├── login/          # Authentication
│   │   │   └── dashboard/      # Main dashboard
│   │   ├── app.component.ts    # Root component
│   │   └── app.routes.ts       # Routing configuration
│   ├── styles.scss             # Global styles & design system
│   ├── index.html              # HTML entry point
│   └── main.ts                 # Application bootstrap
├── angular.json                # Angular CLI config
├── package.json                # Dependencies
└── tsconfig.json               # TypeScript config
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Navigate to the project directory:
   ```bash
   cd bank-rewards-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to `http://localhost:4200`

## Design System

The application uses a premium banking theme with:

- **Primary Color**: Deep Navy Blue (#1a237e)
- **Accent Color**: Gold (#ffc107)
- **Background**: Dark theme (#0a0f1c)
- **Typography**: Inter font family

### CSS Custom Properties

All design tokens are available as CSS custom properties:

```scss
--primary-500: #3f51b5;
--accent-500: #ffc107;
--bg-primary: #0a0f1c;
--text-primary: #f8fafc;
// ... and many more
```

## API Integration

The frontend is designed to connect to a Spring Boot backend. Configure the API base URL in the environment files:

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## User Roles

1. **Admin CES (Super CES)**
   - Full system access
   - Create/delete CES users
   - Cannot delete self

2. **CES User**
   - Manage customers
   - Manage credit cards
   - Generate transactions
   - Process rewards

## Business Rules

- 1 Customer → Multiple Credit Cards
- 50 transactions generated per request (₹500 - ₹50,000)
- Customer Types:
  - Regular: < 3 years association → 5% rewards
  - Premium: ≥ 3 years association → 10% rewards
- Reward points never expire
- Redemption: Cart-based, all-or-nothing

## License

Internal Use Only - Confidential
