# GitHub Pages Configuration

## Project Status
The Black Ops 3 web remake is complete with all core features implemented:
- First-person movement system with thrust-jump mechanics, sprint-to-slide momentum, and crouch camera adjustments
- Weapon system with hitscan weapons and reload mechanics
- HUD elements including crosshair, thrust energy bar, weapon info, and reload indicator
- Wall-run detection framework

## Deployment Setup

The project is already configured for GitHub Pages deployment through the following workflow:
1. Uses GitHub Actions to build and deploy on pushes to main branch
2. Builds using Webpack to create production-ready bundle in `dist/` directory
3. Deploys from `dist/` directory to GitHub Pages

## Build Process

To manually build the project locally:
```bash
npm install
npm run build
```

The built files will be in the `dist/` directory.

## URL Access
The deployed site will be available at: https://[username].github.io/[repository-name]/

## Notes for Deployment
- Ensure GitHub Pages is enabled in repository settings
- Set source to "GitHub Actions" 
- The workflow automatically handles building and deployment