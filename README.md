
# Webpage Design from Image

This is a React + Vite project for a job listing webpage design. The original design is available at https://www.figma.com/design/DyP7XY1WaIzTdTjxElyLhD/Webpage-Design-from-Image.

## Running the code locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Deploy to Vercel

This project is ready for Vercel deployment. You can deploy it in several ways:

### Option 1: Vercel CLI (Recommended)
1. Install Vercel CLI globally:
   ```bash
   npm i -g vercel
   ```

2. In the project directory, run:
   ```bash
   vercel
   ```

3. Follow the prompts to deploy

### Option 2: GitHub + Vercel Dashboard
1. Push your code to a GitHub repository
2. Connect your GitHub account to Vercel
3. Import the repository in your Vercel dashboard
4. Vercel will automatically detect it's a Vite project and deploy it

### Option 3: Drag and Drop
1. Build the project locally: `npm run build`
2. Drag the `dist` folder to https://vercel.com/new

The project includes:
- ✅ Proper `vercel.json` configuration
- ✅ Correct build output directory (`dist`)
- ✅ SPA routing support
- ✅ TypeScript configuration
- ✅ Build optimization  