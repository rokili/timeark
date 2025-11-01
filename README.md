# TimeArk

TimeArk is a photo storage service based on [DataGravity](https://datagravity.io) API, providing users with permanent photo storage solutions.

## Project Structure

```
timeark/
├── components/     # React components
├── lib/           # Utility functions and libraries
├── pages/         # Next.js pages
├── public/        # Static assets
├── styles/        # CSS style files
└── utils/         # Utility functions
```

## Technology Stack

- [Next.js](https://nextjs.org/) - React framework
- [Supabase](https://supabase.io/) - Database and authentication
- [DataGravity API](https://datagravity.io) - Storage infrastructure
- [Arweave](https://arweave.org/) - Permanent storage
- [Stripe](https://stripe.com/) - Payment processing

## Features

1. Customer registration and authentication
2. Album creation and management
3. Photo upload (original and thumbnail)
4. Album static page generation and permanent storage
5. Payment integration (Stripe/PayPal)

## Development Environment Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

The following environment variables need to be configured:

- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anonymous key
- `DATAGRAVITY_API_URL` - DataGravity API URL
- `DATAGRAVITY_API_KEY` - DataGravity API key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret

## Deployment

Deploy to Vercel:

1. Push code to GitHub
2. Connect repository in Vercel
3. Configure environment variables
4. Deploy application