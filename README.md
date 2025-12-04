# BumbleBot - Greenhouse Pollination Monitoring Dashboard

A Next.js-based dashboard for monitoring and managing greenhouse pollination activities, providing real-time insights, zone tracking, and actionable recommendations for growers.

## Features

- **Real-time Zone Monitoring**: Track pollination success rates across multiple greenhouse zones
- **Insights Dashboard**: AI-powered insights with severity indicators and actionable recommendations
- **Performance Analytics**: Visual charts and trends for pollination success rates over time
- **Camera Snapshot Analysis**: ML-powered flower detection and stage classification
- **Interactive Zone Maps**: Spatial visualization of greenhouse zones with performance indicators
- **Detailed Zone Pages**: Comprehensive views for individual zones with recommendations

## Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **pnpm** (package manager) - Install with: `npm install -g pnpm`

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yzia-groq/capstone.git
cd capstone
```

### 2. Install Dependencies

```bash
pnpm install
```

If you don't have `pnpm` installed, you can install it globally:
```bash
npm install -g pnpm
```

Alternatively, you can use `npm` or `yarn`:
```bash
npm install
# or
yarn install
```

### 3. Run the Development Server

```bash
pnpm dev
```

The application will start on [http://localhost:3000](http://localhost:3000)

Open your browser and navigate to `http://localhost:3000` to view the dashboard.

### 4. Build for Production (Optional)

To create an optimized production build:

```bash
pnpm build
```

To start the production server:

```bash
pnpm start
```

## Project Structure

```
capstone/
├── app/                    # Next.js app directory
│   ├── zone/              # Individual zone detail pages
│   ├── insights/          # Insights dashboard
│   ├── performance/       # Performance analytics
│   ├── flowers/           # Flower tracking page
│   └── ...
├── components/            # React components
│   ├── dashboard/        # Dashboard-specific components
│   ├── flower-map-viewer/ # Flower visualization
│   └── ...
├── public/                # Static assets
├── styles/                # Global styles
└── package.json          # Dependencies and scripts
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## Key Pages

- **Dashboard** (`/`) - Main dashboard with KPI cards, zone map, and heatmaps
- **Insights** (`/insights`) - Insights and recommendations dashboard
- **Zone Details** (`/zone/[zone-name]`) - Individual zone performance pages
- **Performance** (`/performance`) - Pollination success rate trends
- **Flowers** (`/flowers`) - Total flowers tracked across zones
- **Active Windows** (`/active-windows`) - Active pollination windows

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Package Manager**: pnpm

## Troubleshooting

### Port Already in Use

If port 3000 is already in use, you can specify a different port:

```bash
pnpm dev -- -p 3001
```

### Installation Issues

If you encounter issues installing dependencies:

1. Clear the cache: `pnpm store prune`
2. Delete `node_modules` and `pnpm-lock.yaml`
3. Run `pnpm install` again

### Build Errors

If you encounter build errors:

1. Make sure you're using Node.js 18 or higher
2. Clear the `.next` directory: `rm -rf .next`
3. Rebuild: `pnpm build`

## Contributing

1. Create a new branch for your feature: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request on GitHub

## Notes

- The application uses mock data for demonstration purposes
- All ML model references and confidence scores are simulated
- Camera snapshots use placeholder images
- The sidebar collapse state is persisted in localStorage

## License

This project is part of a capstone project.

