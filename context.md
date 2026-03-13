# Luxury Perfumes Replica - Project Context

## Overview
**Luxury Perfumes Replica** is a modern e-commerce web application built to simulate a premium fragrance shopping experience. It features a sleek UI/UX tailored for luxury goods, integrating standard e-commerce flows with simulated "hyper-personalization" features to guide users toward their perfect scent.

## Technology Stack
- **Framework**: Next.js 15+ (App Router)
- **UI/Styling**: React 19, Tailwind CSS v4, Radix UI primitives (shadcn/ui), Lucide React icons, Embla Carousel.
- **Backend & Auth**: Supabase (configured with SSR for authentication and database).
- **Payments**: Stripe (`@stripe/stripe-js` and `stripe` Node SDK).

## Core E-Commerce Features
1. **Product Catalog**: Displays curated fragrances (e.g., Midnight Elegance, Rose Garden) utilizing a local state/hardcoded product array for the frontend prototype.
2. **Shopping Cart & Checkout**: Implemented using a React context (`cart-provider.tsx`) and an integrated Stripe checkout API route (`/api/checkout/route.ts`).
3. **User Authentication & Profiles**: Supabase-powered authentication with pages for signup, login, and auth callbacks. Protected profile areas for order history and wishlists are sketched out.
4. **Community features**: Dedicated pages (`/community`) aimed at user engagement and reviews.

## AI & Hyper-Personalization

The application currently prototypes "hyper-personalization" to enhance the user experience, though the actual machine learning backend is not yet attached.

### 1. Fragrance Finder Quiz (`/app/quiz/page.tsx`)
- **Current Implementation**: A 5-step interactive questionnaire asking about scent profiles, occasions, intensity preferences, budgets, and specific notes. It uses a **hardcoded scoring algorithm** (assigning point values for matching properties) to calculate a "Match Percentage" for each product and recommends the top scorers.
- **How Hyper-Personalization is planned**: The UI is designed to feel highly personalized ("Your Perfect Match"), simulating an intelligent recommendation engine. Future improvements would involve replacing the hardcoded algorithm with an AI/ML backend that tracks user browsing behavior, previous purchases, and nuanced quiz data to generate dynamic matches.

### 2. AI Chatbot Assistant (`/components/ai-chat.tsx`)
- **Current Implementation**: A pop-over chat widget that acts as a mock "Fragrance Assistant". It currently relies on **keyword matching** (e.g., checking for words like "recommendation", "price", "hi") to return predefined, hardcoded responses. It also fakes a typing delay to simulate AI thought processes.
- **How Hyper-Personalization is planned**: The chatbot is styled as an intelligent agent. The next step for this feature is to integrate an actual LLM (Large Language Model) API via a Next.js API route. This would allow the chatbot to converse naturally with the user, query the product database dynamically, and provide genuine semantic recommendations based on a user's free-text requests.
