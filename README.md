# Yumnin Cake - Professional Cake Shop Website

A modern, responsive cake shop website built with React, Vite, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Beautiful UI with smooth animations
- 📱 Fully responsive design
- 🛒 Product showcase with filtering
- 📸 Gallery with lightbox
- 💬 WhatsApp integration for orders
- 📝 Contact form
- ⚡ Fast performance with Vite

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React Icons

## Installation

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## Project Structure

```
client/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── home/
│   │   ├── layout/
│   │   └── ui/
│   ├── data/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## Customization

### Update WhatsApp Number

Change the phone number in:
- `src/components/ui/WhatsAppFloat.jsx`
- `src/components/common/CakeCard.jsx`
- `src/pages/Contact.jsx`

### Update Contact Information

Edit the contact details in:
- `src/components/layout/Footer.jsx`
- `src/pages/Contact.jsx`

### Update Menu Items

Edit cake data in:
- `src/data/cakes.js`

## License

All rights reserved © 2024 Yumnin Cake
