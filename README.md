# PhoneDonate - Charity Phone Donation Platform

![Vue.js](https://img.shields.io/badge/Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=white)

A modern, full-stack web application that allows people to donate old phones to charity. Built with Vue.js 3, TypeScript, and Supabase for a seamless donation tracking experience.

**You are most welcome to use this code in your commercial projects, all that I ask in return is that you credit my work by providing a link back to this repository. Thank you & Enjoy!**

## ✨ Features

### For Donors
- **User Registration & Authentication**: Sign up and log in securely
- **Donation Form**: Enter phone details (brand, model, condition)
- **Donation Methods**: Choose between mail or drop-off
- **Unique Code Generation**: Get a unique code to attach to the device
- **Donation Tracking**: View all your donations and their current status
- **Progress Tracking**: See the journey from submission to final distribution

### For Admins
- **Admin Dashboard**: Overview of all donations with statistics
- **Status Management**: Mark donations as received or given away
- **Filtering & Search**: Filter donations by status and method
- **Donor Information**: View donor email addresses
- **Real-time Updates**: Track donation progress in real-time

### For All Users
- **Landing Page**: Explains the platform and its impact
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Real-time Updates**: Live status updates using Supabase

## Tech Stack

- **Frontend**: Vue 3 + TypeScript + Vite
- **State Management**: Pinia
- **Routing**: Vue Router
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **Styling**: CSS3 with modern features
- **Build Tool**: Vite

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- A Supabase account ([free tier available](https://supabase.com))

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/phone-donation-app.git
cd phone-donation-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your Supabase credentials
```

4. **Set up Supabase database**
- Create a new project at [supabase.com](https://supabase.com)
- Run the SQL in `supabase-schema.sql` in your Supabase SQL editor

5. **Start the development server**
```bash
npm run dev
```

Visit `http://localhost:5173` to see the application!

## 📱 Demo

### User Flow
1. **Landing Page** - Learn about the platform
2. **Sign Up/Login** - Secure authentication
3. **Donate** - Fill out phone details and get unique code  
4. **Track** - Monitor donation status

### Admin Flow
1. **Dashboard** - View statistics and all donations
2. **Manage** - Update donation status as items are received/distributed
3. **Filter** - Sort by status, method, or date

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- A Supabase account and project

### 1. Clone and Install Dependencies

```bash
cd phone-donation-app
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anon key
3. Copy `.env.local` and update with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Set Up Database

1. Go to your Supabase project dashboard
2. Navigate to the SQL Editor
3. Run the contents of `supabase-schema.sql` to create tables and policies

### 4. Create an Admin User

1. First, sign up through the app with your admin email
2. In Supabase SQL Editor, run:

```sql
UPDATE profiles 
SET is_admin = true 
WHERE email = 'your-admin-email@example.com';
```

### 5. Run the Application

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   └── NavBar.vue           # Navigation component
├── lib/
│   └── supabase.ts          # Supabase client configuration
├── stores/
│   ├── auth.ts              # Authentication store
│   └── donations.ts         # Donations store
├── views/
│   ├── HomeView.vue         # Landing page
│   ├── LoginView.vue        # Login page
│   ├── SignUpView.vue       # Registration page
│   ├── DonateView.vue       # Donation form
│   ├── MyDonationsView.vue  # User's donations
│   └── AdminView.vue        # Admin dashboard
├── router/
│   └── index.ts             # Vue Router configuration
├── App.vue                  # Main app component
└── main.ts                  # App entry point
```

## Database Schema

### Tables

#### profiles
- `id` (UUID, Primary Key) - References auth.users
- `email` (TEXT) - User email
- `is_admin` (BOOLEAN) - Admin flag
- `created_at` (TIMESTAMP) - Account creation time

#### donations
- `id` (UUID, Primary Key) - Donation ID
- `user_id` (UUID) - References profiles.id
- `brand` (TEXT) - Phone brand
- `model` (TEXT) - Phone model
- `condition` (TEXT) - Phone condition (Excellent, Good, Fair, Poor)
- `donation_method` (TEXT) - mail or drop_off
- `unique_code` (TEXT) - Generated donation code
- `status` (TEXT) - pending, received, or given_away
- `created_at` (TIMESTAMP) - Submission time
- `updated_at` (TIMESTAMP) - Last update time

## Features in Detail

### Authentication Flow
1. Users sign up with email/password
2. Supabase handles authentication and creates profile
3. Admin status can be manually assigned in database
4. Route guards protect authenticated and admin-only pages

### Donation Process
1. User fills out donation form
2. Unique code is generated (format: DON-XXXXXXX)
3. Donation record is created in database
4. User receives code to print/write on device
5. Admin can track and update status

### Admin Management
- View all donations with filtering options
- Update donation status from pending → received → given away
- Real-time statistics dashboard
- Donor contact information access

## Security Features

- Row Level Security (RLS) enabled on all tables
- Users can only view/edit their own donations
- Admins have elevated permissions for all donations
- Authentication required for protected routes
- Input validation and sanitization

## Environment Variables

Make sure to set these in your `.env.local` file:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Getting Started Checklist

- [ ] Install Node.js 18+
- [ ] Create Supabase project
- [ ] Run `npm install`
- [ ] Set up environment variables
- [ ] Run database schema
- [ ] Create admin user
- [ ] Start development server
- [ ] Test user registration
- [ ] Test donation flow
- [ ] Test admin features

Enjoy building your charity donation platform! 🎉
