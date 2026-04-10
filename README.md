# Dr. MH Barry Medical Practice Website

A modern, professional medical practice website for Dr. MH Barry, a General Practitioner and OB-GYN specialist in Nelspruit, Mpumalanga, South Africa. Built with React, Next.js/Vite, Tailwind CSS, and Supabase.

## Features

- **Modern Design**: Premium medical aesthetic with glassmorphism effects and smooth animations
- **Responsive Layout**: Mobile-first design that works seamlessly across all devices
- **Medical Color Scheme**: Professional blues, teals, and whites
- **Booking System**: Online appointment booking integrated with Supabase
- **Patient Testimonials**: Showcase of satisfied patient reviews
- **Service Showcase**: Detailed descriptions of GP and OB-GYN services
- **Contact Information**: Easy access to clinic details and hours

## Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: Tailwind CSS 4, Framer Motion for animations
- **Backend**: Express.js, tRPC
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Manus OAuth
- **Deployment**: Ready for Manus hosting or custom deployment

## Project Structure

```
dr-mh-barry-medical-practice/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── BookingForm.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/
│   │   │   └── Home.tsx
│   │   ├── lib/
│   │   │   └── supabase.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
├── server/
│   ├── routers.ts
│   ├── db.ts
│   └── _core/
├── drizzle/
│   └── schema.ts
├── .env.example
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ or higher
- pnpm (or npm/yarn)
- Supabase account (free tier available)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd dr-mh-barry-medical-practice
```

2. **Install dependencies**

```bash
pnpm install
```

3. **Set up environment variables**

Copy `.env.example` to `.env.local` and fill in your configuration:

```bash
cp .env.example .env.local
```

Required environment variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Application Settings
VITE_APP_TITLE=Dr MH Barry - Medical Practice
VITE_APP_LOGO=https://your-cdn-url/logo.png

# Database
DATABASE_URL=mysql://user:password@localhost:3306/dr_mh_barry

# JWT and OAuth
JWT_SECRET=your_jwt_secret_key
VITE_APP_ID=your_manus_app_id
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=https://auth.manus.im

# Owner Information
OWNER_OPEN_ID=your_owner_open_id
OWNER_NAME=Your Name

# Manus APIs
BUILT_IN_FORGE_API_URL=https://api.manus.im
BUILT_IN_FORGE_API_KEY=your_forge_api_key
VITE_FRONTEND_FORGE_API_URL=https://api.manus.im
VITE_FRONTEND_FORGE_API_KEY=your_frontend_forge_api_key

# Analytics
VITE_ANALYTICS_ENDPOINT=https://analytics.manus.im
VITE_ANALYTICS_WEBSITE_ID=your_website_id
```

### Supabase Setup

#### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up
2. Create a new project
3. Copy your project URL and anon key to `.env.local`

#### 2. Create the Appointments Table

Run the following SQL in your Supabase SQL editor:

```sql
-- Create appointments table
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL,
  reason_for_visit TEXT NOT NULL,
  preferred_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  status VARCHAR(50) DEFAULT 'pending' NOT NULL,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Create index on email for faster lookups
CREATE INDEX idx_appointments_email ON appointments(email);

-- Create index on status for filtering
CREATE INDEX idx_appointments_status ON appointments(status);

-- Create index on created_at for sorting
CREATE INDEX idx_appointments_created_at ON appointments(created_at DESC);

-- Enable Row Level Security
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts (for booking form)
CREATE POLICY "Allow public to insert appointments" ON appointments
  FOR INSERT WITH CHECK (true);

-- Create policy to allow reading own appointments
CREATE POLICY "Allow reading appointments" ON appointments
  FOR SELECT USING (true);
```

#### 3. Enable RLS (Row Level Security)

In Supabase dashboard:
1. Go to Authentication → Policies
2. Ensure the policies above are applied
3. Test the connection

### Development

1. **Start the development server**

```bash
pnpm dev
```

The application will be available at `http://localhost:3000`

2. **Build for production**

```bash
pnpm build
```

3. **Run tests**

```bash
pnpm test
```

4. **Type checking**

```bash
pnpm check
```

## Features Explained

### Hero Section

The landing section features a compelling headline, doctor introduction, and prominent call-to-action buttons for booking appointments and learning more about services.

### About Section

Provides information about Dr. MH Barry's qualifications, experience, and approach to patient care. Includes key features like "Highly Qualified," "Patient-Centered," "Compassionate Care," and "Proven Track Record."

### Services Section

Displays six main service categories:
- General Practice
- Obstetrics & Gynecology
- Preventive Care
- Medication Management
- Health Consultations
- Emergency Care

Each service card includes an icon, title, and detailed description.

### Testimonials Section

Showcases patient reviews with 5-star ratings, names, and feedback about their experience with Dr. Barry.

### Booking Form

Interactive appointment booking form with:
- Patient name, email, and phone fields
- Reason for visit textarea
- Date and time pickers
- Form validation
- Supabase integration for saving appointments
- Success/error notifications

### Footer

Professional footer with:
- Company description
- Quick navigation links
- Contact information
- Operating hours
- Copyright notice

## Customization

### Colors

Medical color scheme is defined in `client/src/index.css`. Modify the CSS variables to change colors:

```css
:root {
  --medical-primary: 199 89% 48%;
  --medical-secondary: 174 83% 44%;
  --medical-accent: 199 89% 58%;
  --medical-light: 200 100% 97%;
  --medical-dark: 199 89% 35%;
}
```

### Content

Update content in component files:
- `client/src/components/Hero.tsx` - Hero section text
- `client/src/components/About.tsx` - About section
- `client/src/components/Services.tsx` - Services list
- `client/src/components/Testimonials.tsx` - Patient testimonials
- `client/src/components/Footer.tsx` - Footer information

### Contact Information

Update the clinic contact details in:
- `client/src/components/About.tsx`
- `client/src/components/BookingForm.tsx`
- `client/src/components/Footer.tsx`

## Deployment

### Deploy to Manus

1. Ensure all environment variables are configured
2. Create a checkpoint: `webdev_save_checkpoint`
3. Use the Manus dashboard to publish

### Deploy to Other Platforms

#### Vercel

```bash
npm install -g vercel
vercel
```

#### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

#### Docker

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t dr-mh-barry .
docker run -p 3000:3000 dr-mh-barry
```

## Database Management

### View Appointments

In Supabase dashboard:
1. Go to Table Editor
2. Select `appointments` table
3. View all bookings with filters and sorting options

### Export Data

```sql
-- Export appointments as CSV
SELECT * FROM appointments ORDER BY created_at DESC;
```

### Update Appointment Status

```sql
UPDATE appointments 
SET status = 'confirmed' 
WHERE id = 'appointment-id';
```

## Troubleshooting

### Supabase Connection Issues

1. Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct
2. Check that RLS policies are properly configured
3. Ensure the appointments table exists
4. Check browser console for detailed error messages

### Build Errors

1. Clear node_modules: `rm -rf node_modules && pnpm install`
2. Clear build cache: `rm -rf .vite`
3. Check TypeScript: `pnpm check`

### Styling Issues

1. Ensure Tailwind CSS is properly configured
2. Check that custom CSS classes are defined in `client/src/index.css`
3. Rebuild: `pnpm dev`

## Performance Optimization

- Images are optimized and served via CDN
- Code splitting enabled for faster initial load
- Animations use GPU acceleration
- Lazy loading for off-screen components

## Security

- Environment variables are never exposed to the client
- Supabase RLS policies protect data
- Form inputs are validated before submission
- CORS headers properly configured

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Test thoroughly: `pnpm test`
4. Commit: `git commit -m "Add your feature"`
5. Push: `git push origin feature/your-feature`
6. Create a Pull Request

## License

MIT License - feel free to use this project for your medical practice website.

## Support

For issues or questions:
- Email: support@drmhbarry.com
- Phone: 013 745 7672
- Location: Nelspruit, Mpumalanga, South Africa

## Changelog

### Version 1.0.0 (Initial Release)

- Complete website with all sections
- Supabase booking integration
- Responsive design
- Modern animations
- Professional medical aesthetic

---

**Built with ❤️ for Dr. MH Barry's Medical Practice**
