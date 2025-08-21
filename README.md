# Support Quality Intelligence Dashboard

A modern Next.js dashboard application for monitoring and analyzing support quality using advanced RAG (Retrieval-Augmented Generation) technology.

## Features

- **Real-time Dashboard**: Monitor support metrics, email volume, and response times
- **RAG Verification**: Advanced support response verification using AI
- **Email Classification**: Automatic categorization and priority assessment
- **Health Monitoring**: Real-time API and service health checks
- **Reports & Analytics**: Comprehensive reporting and data export
- **Webhook Integration**: Real-time notifications and data synchronization

## Backend API Integration

This application integrates with the **Support Quality Intelligence API** at `https://afcbde6a8d8a.ngrok-free.app`.

### API Endpoints

- **Health Check**: `/health` - Basic API health status
- **Detailed Health**: `/health/` - Comprehensive service health information
- **RAG Verification**: `/api/v1/verify-support-response` - Support response quality analysis
- **Email Classification**: `/classification` - Email categorization and priority assessment
- **Email Processing**: `/email` - Complete email processing pipeline
- **Webhooks**: `/webhook` - Webhook management and registration
- **Reports**: `/reports` - Report generation and management

### Configuration

The API URL can be configured using environment variables:

```bash
# Set the backend API URL
NEXT_PUBLIC_API_URL=https://afcbde6a8d8a.ngrok-free.app
```

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
my-app/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Main dashboard page
│   ├── emails/           # Email management
│   ├── agents/           # Agent performance
│   ├── reports/          # Reports and analytics
│   ├── settings/         # Application settings
│   └── rag-test/         # RAG verification testing
├── components/           # React components
│   ├── ui/              # Reusable UI components
│   ├── dashboard/       # Dashboard-specific components
│   ├── emails/          # Email management components
│   └── layout/          # Layout components
├── hooks/               # Custom React hooks
├── lib/                 # Utility libraries
│   ├── api-client.ts    # Backend API client
│   ├── config.ts        # Application configuration
│   └── utils.ts         # Utility functions
└── contexts/            # React contexts
```

## API Integration Features

### RAG Verification
Test and verify support response quality with:
- Factual accuracy assessment
- Guideline compliance checking
- Completeness evaluation
- Tone analysis
- Improvement suggestions

### Email Processing
Comprehensive email analysis including:
- Automatic classification
- Priority assessment
- Sentiment analysis
- Entity extraction

### Health Monitoring
Real-time monitoring of:
- API connectivity
- Database status
- Vector store health
- Service response times

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


