# Quick Setup Guide

## Prerequisites
1. **Node.js 18+** - Download from [nodejs.org](https://nodejs.org/)
2. **Supabase Account** - Sign up at [supabase.com](https://supabase.com)

## Step-by-Step Setup

### 1. Project Setup
```bash
# Dependencies are already installed
cd phone-donation-app
npm run dev
```

### 2. Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (usually 2-3 minutes)
3. Go to **Settings** → **API**
4. Copy your **Project URL** and **anon public key**

### 3. Environment Configuration
1. Open `.env.local` in the project root
2. Replace the placeholder values:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Database Setup
1. In your Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase-schema.sql` and paste it
4. Click **Run** to execute the SQL

### 5. Create Admin User
1. First, visit your app at `http://localhost:5173`
2. Sign up with the email you want to be admin
3. Go back to Supabase **SQL Editor**
4. Run this query (replace with your email):
```sql
UPDATE profiles 
SET is_admin = true 
WHERE email = 'your-admin-email@example.com';
```

### 6. Test the Application
1. **Landing Page**: Visit `http://localhost:5173`
2. **Sign Up**: Create a regular user account
3. **Login**: Test login functionality
4. **Donate**: Fill out a donation form
5. **Admin**: Login with your admin account and visit `/admin`

## Features to Test

### User Features
- [ ] Sign up and email verification
- [ ] Login and logout
- [ ] Create a donation with phone details
- [ ] Generate unique donation code
- [ ] View "My Donations" page
- [ ] Track donation status

### Admin Features
- [ ] Login as admin
- [ ] View admin dashboard with statistics
- [ ] See all donations in table format
- [ ] Filter donations by status and method
- [ ] Update donation status (pending → received → given away)
- [ ] View donor email addresses

### General Features
- [ ] Responsive design on mobile
- [ ] Navigation between pages
- [ ] Landing page information
- [ ] Authentication redirects

## Troubleshooting

### Common Issues

**"Cannot connect to Supabase"**
- Check your `.env.local` file has correct URLs
- Verify your Supabase project is active
- Make sure you saved the file after editing

**"Permission denied" errors**
- Make sure you ran the `supabase-schema.sql` completely
- Check that Row Level Security policies were created

**TypeScript errors in IDE**
- These are usually safe to ignore during development
- Run `npm run build` to check for real issues

**Admin features not working**
- Make sure you ran the admin user SQL query
- Check that `is_admin` is set to `true` in the profiles table

### Database Issues
If you need to reset your database:
1. Go to Supabase **SQL Editor**
2. Run: `DROP SCHEMA public CASCADE; CREATE SCHEMA public;`
3. Re-run the `supabase-schema.sql` file

## Next Steps

1. **Customize Design**: Modify colors and styling in Vue components
2. **Add Features**: Extra fields, email notifications, etc.
3. **Deploy**: Use Netlify, Vercel, or similar for hosting
4. **Production Setup**: Set up proper email templates in Supabase

## Support

- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Vue 3 Docs**: [vuejs.org/guide](https://vuejs.org/guide/)
- **Issues**: Check the project README for more detailed troubleshooting

Happy coding! 🚀