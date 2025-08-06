# FassetVerse Landing Page

This is a modern, visually-rich landing page for FassetVerse, built with Next.js and styled with Tailwind CSS and ShadCN UI components. It features complex 3D elements and a vibrant, energetic aesthetic.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (v15) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
- **3D Graphics**: [Three.js](https://threejs.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)

## Project Structure

The project follows a standard Next.js App Router structure:

```
.
├── public/               # Static assets
├── src/
│   ├── app/              # Application routes, pages, and layouts
│   │   ├── globals.css   # Global styles and Tailwind directives
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main page component
│   ├── components/
│   │   ├── sections/     # Components for each section of the page
│   │   ├── ui/           # Reusable UI components from ShadCN
│   │   ├── card-3d-effect.tsx # Logic for the 3D card tilt effect
│   │   ├── footer.tsx
│   │   ├── header.tsx
│   │   └── three-character.tsx # 3D hero character component
│   ├── hooks/            # Custom React hooks
│   └── lib/              # Utility functions
├── package.json          # Project dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (or your preferred package manager like yarn or pnpm)

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server and see the application in action, run:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. The port is configured in `package.json`.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the files.

## Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This will create an optimized build in the `.next` directory. You can then start the production server with:

```bash
npm run start
```
