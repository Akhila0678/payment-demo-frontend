# Payment Demo Frontend

A React-based frontend for payment processing with Stripe integration.

## Features

- Payment form with Stripe Elements
- Real-time payment status updates
- Transaction history viewer
- Responsive design
- Error handling and validation

## Tech Stack

- **Framework:** React 18
- **Payment UI:** Stripe React Elements
- **HTTP Client:** Axios
- **Routing:** React Router v6

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Backend API running (see payment-demo-backend)
- Stripe account (test mode)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Akhila0678/payment-demo-frontend.git
cd payment-demo-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your Stripe publishable key
```

4. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/       # Reusable components
│   ├── PaymentForm.js
│   └── TransactionList.js
├── pages/            # Page components
│   ├── HomePage.js
│   └── TransactionsPage.js
├── services/         # API client
│   └── api.js
├── App.js            # Main app component
└── index.js          # Entry point
```

## Environment Variables

See `.env.example` for all required environment variables.

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Docker

Build and run with Docker:

```bash
docker build -t payment-demo-frontend .
docker run -p 3000:80 payment-demo-frontend
```

## License

MIT
