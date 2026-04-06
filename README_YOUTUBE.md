# 🛒 Cart Expansion - Shopify App

A modern Shopify app built with **React Router** that transforms your store's cart experience with the **Cart Transform Function**. Features intelligent product grouping, quantity management, and real-time cart optimization.

**[Watch the demo on YouTube](#)** | **[View documentation](#development)**

---

## ✨ Features

- 🚀 **Cart Transform Function** - Real-time cart optimization using Shopify Functions
- 📦 **Smart Product Grouping** - Automatically group similar products
- 🔢 **Quantity Management** - Enhance cart quantity handling
- 💾 **Session Persistence** - Secure session storage with Prisma
- 🔗 **GraphQL API Integration** - Full Admin API support
- 🎨 **Modern React Router** - Latest React Router architecture
- 📱 **Responsive Design** - Mobile-friendly interface
- 🐳 **Docker Ready** - Deployment-ready Docker configuration

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- [Shopify CLI](https://shopify.dev/docs/apps/tools/cli/getting-started)
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/cart-expansion.git
cd cart-expansion

# Install dependencies
npm install

# Create Prisma database
npx prisma generate
npx prisma migrate dev
```

### Local Development

```bash
# Start the Shopify app dev server
shopify app dev

# Press P to open your app URL
# Click "Install" to install the app on your test store
```

The development environment is powered by [Shopify CLI](https://shopify.dev/docs/apps/tools/cli). It automatically:
- Logs into your Shopify account
- Connects to your test store
- Manages environment variables
- Creates a secure tunnel
- Hot-reloads your changes

---

## 📁 Project Structure

```
cart-expansion/
├── app/                           # Main app directory
│   ├── routes/                    # React Router pages
│   │   ├── app._index.tsx         # Dashboard & product management
│   │   ├── app.additional.tsx     # Additional features
│   │   ├── auth.login/            # Authentication
│   │   └── webhooks/              # Webhook handlers
│   ├── shopify.server.ts          # Shopify API configuration
│   ├── db.server.ts               # Database operations
│   └── root.tsx                   # App root component
│
├── extensions/
│   └── cart/                      # Cart Transform Function
│       ├── src/
│       │   ├── cart_transform_run.js    # Transform logic
│       │   └── index.js                 # Extension entry
│       └── schema.graphql         # GraphQL input schema
│
├── prisma/
│   ├── schema.prisma              # Database schema
│   └── migrations/                # Database migrations
│
├── public/                        # Static assets
├── shopify.app.toml               # App configuration
├── package.json                   # Dependencies
└── vite.config.ts                 # Build configuration
```

---

## 🔌 Cart Transform Function

The Cart Transform Function allows you to customize cart behavior:

### How It Works

1. **Receives**: Current cart contents when customers view or modify their cart
2. **Processes**: Your custom logic in `extensions/cart/src/cart_transform_run.js`
3. **Returns**: Modified cart line items with updates, deletions, or grouping

### Example: Product Grouping

```javascript
// extensions/cart/src/cart_transform_run.js
export function cartTransform(cart) {
  // Group similar products
  const grouped = {};
  
  cart.lines.forEach(line => {
    const key = line.merchandise.product.id;
    if (grouped[key]) {
      grouped[key].quantity += line.quantity;
    } else {
      grouped[key] = line;
    }
  });

  return Object.values(grouped);
}
```

---

## 📊 Admin Dashboard

The app includes a React Router dashboard at `/app` where you can:

- View all installed products
- Set custom metadata on products
- Monitor cart transform logs
- Manage app configuration

### Key Routes

| Route | Purpose |
|-------|---------|
| `/app` | Dashboard (main page) |
| `/app/additional` | Additional features |
| `/auth/login` | Authentication |

---

## 💾 Database Setup

This app uses **Prisma** with **SQLite** by default (perfect for development).

### For Production

For production deployments, switch to a production-grade database:

```bash
# PostgreSQL (recommended)
DATABASE_URL="postgresql://user:password@host/dbname"

# MySQL
DATABASE_URL="mysql://user:password@host/dbname"

# MongoDB
DATABASE_URL="mongodb+srv://user:password@cluster.mongodb.net/dbname"
```

Update `prisma/schema.prisma` datasource provider and run migrations.

---

## 🔧 Development

### Available Commands

```bash
# Development
npm run dev                    # Start dev server

# Building
npm run build                  # Production build

# Database
npm run prisma generate        # Generate Prisma client
npx prisma migrate dev         # Create and run migrations
npx prisma studio             # Open Prisma Studio

# Code Quality
npm run lint                   # ESLint check
npm run typecheck              # TypeScript check

# Deployment
npm run deploy                 # Deploy to Shopify
npm run docker-start           # Start in Docker
```

### GraphQL Queries

Query products using the Admin API:

```typescript
// app/routes/app._index.tsx
export async function loader({ request }) {
  const { admin } = await shopify.authenticate.admin(request);

  const response = await admin.graphql(`
    {
      products(first: 25) {
        nodes {
          id
          title
          handle
          description
        }
      }
    }
  `);

  return await response.json();
}
```

---

## 🚢 Deployment

### Docker Deployment

```bash
# Build Docker image
docker build -t cart-expansion .

# Run container
docker run -p 3000:3000 cart-expansion
```

### Shopify CLI Deploy

```bash
shopify app deploy
```

This packages and deploys your app to Shopify's hosting.

---

## 📚 Documentation

- [Shopify Dev Docs](https://shopify.dev/docs)
- [React Router Documentation](https://reactrouter.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Cart Transform Functions](https://shopify.dev/docs/apps/checkout/cart-transform)

---

## 🎓 Learning Resources

### Shopify Functions

- [Shopify Functions Overview](https://shopify.dev/docs/apps/functions)
- [Cart Transform Tutorials](https://shopify.dev/docs/apps/checkout/cart-transform)

### GraphQL

- [Admin API Reference](https://shopify.dev/docs/api/admin-graphql)
- [GraphQL Playground](https://shopify.dev/docs/api/admin-graphql/playground)

---

## 🤝 Contributing

Feel free to fork this repository and submit pull requests for any improvements!

### Community & Support

- [Shopify Dev Slack](https://shopify.dev/community)
- [Stack Overflow - Shopify API](https://stackoverflow.com/questions/tagged/shopify-api)

---

## 📄 License

This project is based on the [Shopify App Template](https://github.com/Shopify/shopify-app-template-react-router) and follows the same license terms.

---

## 📺 YouTube Content Ideas

If you're creating YouTube content about this app:

1. **Setup Tutorial** - Step-by-step installation and configuration
2. **Cart Transform Deep Dive** - How the Function works
3. **Building Custom Features** - Extend the app with new functionality
4. **Shopify Workflow** - Connect to Shopify workflows and triggers
5. **Product Grouping Demo** - Show real-world use cases
6. **Performance Optimization** - Best practices for scale
7. **Deployment Guide** - Deploy to production

---

## 🌟 Show Your Support

If this project helps you build amazing Shopify apps, please:
- ⭐ Star this repository
- 🔗 Share and tag us on social media
- 📢 Mention it in your YouTube video

---

**Built with ❤️ for the Shopify community**

For questions or collaboration inquiries, feel free to reach out!

---

## Quick Links

- 🏠 [GitHub Repository](https://github.com/YOUR_USERNAME/cart-expansion)
- 📺 [YouTube Channel](#)
- 🐦 [Twitter](#)
- 💼 [LinkedIn](#)

---

**Last Updated**: April 2025 | **Node Version**: 20.19+ | **React Router**: 7.12.0+
