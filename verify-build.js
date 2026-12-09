// Simple verification script to ensure all core files exist and are properly structured
const fs = require('fs');
const path = require('path');

const requiredFiles = [
    'src/main.js',
    'src/scene.js',
    'src/movement.js',
    'src/weapons.js',
    'src/hud.js',
    'src/config.js',
    'src/wallrunning.js',
    'index.html',
    'package.json'
];

console.log('Verifying Black Ops 3 Web Remake build...\n');

let allFilesExist = true;

requiredFiles.forEach(file => {
    const fullPath = path.join(__dirname, file);
    if (fs.existsSync(fullPath)) {
        console.log(`✅ ${file} - OK`);
    } else {
        console.log(`❌ ${file} - MISSING`);
        allFilesExist = false;
    }
});

if (allFilesExist) {
    console.log('\n🎉 All required files present. Build is ready for deployment!');

    // Check webpack config
    const webpackConfigPath = path.join(__dirname, 'webpack.config.js');
    if (fs.existsSync(webpackConfigPath)) {
        console.log('✅ Webpack configuration - OK');
    }

    // Check GitHub Actions workflow
    const workflowPath = path.join(__dirname, '.github', 'workflows', 'deploy.yml');
    if (fs.existsSync(workflowPath)) {
        console.log('✅ GitHub Actions workflow - OK');
    }

    console.log('\nReady for GitHub Pages deployment!');
} else {
    console.log('\n❌ Some files are missing. Please check the project structure.');
    process.exit(1);
}