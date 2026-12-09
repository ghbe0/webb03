# Black Ops 3 Web Remake

A web browser remake of Call of Duty: Black Ops 3 using Three.js and WebGL.

## Features Implemented

- First-person movement system with:
  - Walking and sprinting
  - Jumping and crouching
  - Thrust-jump mechanics with energy management
  - Wall-run detection (basic implementation)
- Weapon system with:
  - Hitscan weapons (assault rifle, shotgun, sniper)
  - Reload mechanics
  - Ammo counter
  - Muzzle flash effects
- HUD elements:
  - Crosshair
  - Thrust energy bar
  - Current weapon name and ammo
  - Reload indicator

## Project Structure

```
webbo3/
├── index.html          # Main HTML file
├── src/
│   ├── main.js         # Entry point and game loop
│   ├── scene.js        # Three.js scene setup and rendering
│   ├── movement.js     # Player movement and physics
│   ├── weapons.js      # Weapon system and shooting mechanics
│   ├── hud.js          # Heads-up display elements
│   └── config.js       # Game configuration and constants
├── webpack.config.js   # Webpack build configuration
├── package.json        # Project dependencies and scripts
└── README.md           # This file
```

## Installation

1. Clone the repository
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

## Controls

- W/A/S/D: Move
- Space: Jump
- Shift: Sprint
- Control: Crouch
- E: Thrust jump
- Mouse: Look around
- R: Reload weapon

## Deployment

The project is configured for deployment to GitHub Pages. The build process creates a production-ready bundle in the `dist/` directory.

### GitHub Pages Setup
1. Enable GitHub Pages in your repository settings
2. Set the source to "GitHub Actions" 
3. The workflow will automatically build and deploy on pushes to the main branch

### Build Process
```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

The built files will be in the `dist/` directory and automatically deployed to GitHub Pages.

## License

MIT LicenseForce rebuild
Deployment fix
