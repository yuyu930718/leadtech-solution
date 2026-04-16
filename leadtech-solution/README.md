# LeadTech Solution GmbH - Official Website

This is a professional B2B export website built with React, TypeScript, and Tailwind CSS.

## Features

- **Multi-language Support**: English and Chinese (switchable).
- **Responsive Design**: Optimized for Desktop, Tablet, and Mobile.
- **EU Compliance Focus**: Highlighted certification standards (EFSA, REACH, etc.).
- **Product Center**: Categorized display with search and filter functionality.
- **Contact Form**: Inquiry form for B2B leads.
- **Cloudflare Ready**: Optimized for Cloudflare Pages deployment.

## Getting Started

### 1. Installation
If you have Node.js installed, run:
```bash
npm install
```

### 2. Development
```bash
npm run dev
```

### 3. Build
```bash
npm run build
```

## Cloudflare Pages Deployment

1. Push this code to a GitHub/GitLab repository.
2. Log in to your Cloudflare Dashboard.
3. Go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
4. Select your repository.
5. In the build settings, use:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
6. Click **Save and Deploy**.

## Customization

- **Logo**: Replace the placeholder "L" in `src/components/Navbar.tsx`.
- **Products**: Edit `src/data/products.ts` to add or modify products.
- **Address/Contact**: Update `src/data/translations.ts` with your actual office details.
- **Images**: Place your product images in `public/images/` and update the paths in `src/data/products.ts`.
