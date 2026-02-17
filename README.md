# Modern Portfolio Website

A sleek, responsive, and data-driven portfolio website built with **Next.js 15**, **React 19**, and **Tailwind CSS 4**. Designed to showcase professional experience, technical skills, and featured projects with smooth animations and dark mode support.

## 🚀 Key Features

- **Responsive Design:** Optimized for all devices, from mobile to desktop.
- **Dynamic Content:** Easily update your portfolio by editing a single data file.
- **Dark Mode Support:** Built-in theme switching using `next-themes`.
- **Smooth Animations:** Powered by `framer-motion` for an interactive user experience.
- **Modern Tech Stack:** Utilizes the latest versions of Next.js and Tailwind CSS.
- **Section-based Layout:** Includes Hero, About, Tech Stack, Projects, Experience, and Contact sections.

## 🛠️ Tech Stack

- **Frontend:** [Next.js 15](https://nextjs.org/) (App Router), [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State/Theming:** `next-themes`
- **Language:** [TypeScript](https://www.typescriptlang.org/)

## 📁 Project Structure

```text
src/
├── app/              # Next.js App Router (Layouts & Pages)
├── components/       # Reusable UI components
│   ├── layout/       # Navbar, Footer, Theme Provider
│   ├── sections/     # Hero, About, Projects, etc.
│   └── ui/           # Small UI primitives (Heading, etc.)
├── lib/
│   ├── data.ts       # Main data file for projects & experience
│   └── utils.ts      # Utility functions (Tailwind merge, etc.)
└── public/           # Static assets (SVGs, Favicon)
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 18.x or later
- npm / pnpm / yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/my-portfolio.git
    cd my-portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

4.  **Open in your browser:**
    Navigate to [http://localhost:3000](http://localhost:3000) to view your site.

<!-- ## ✍️ Customizing Your Data

To update the content (projects, skills, experience), edit the file:
`src/lib/data.ts`

This file exports objects and arrays that are used across the entire application. Simply update the values there, and the changes will reflect on the site immediately. -->

## 🧪 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 📄 License

Copyright © 2024 Om Bhambale. All rights reserved. This project is for personal use and is not licensed for redistribution or public contribution.
