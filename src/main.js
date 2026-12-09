import * as THREE from 'three';
import { SceneHandler } from './scene.js';
import { initMovement } from './movement.js';
import { initWeapons } from './weapons.js';
import { initHUD } from './hud.js';

// Initialize game components
const container = document.getElementById('canvas-container');
const sceneHandler = new SceneHandler(container);
const movement = initMovement(sceneHandler.getScene());
const weapons = initWeapons(sceneHandler.getScene());
const hud = initHUD();

// Create player object for movement
const player = new THREE.Object3D();
player.position.set(0, 1, 0);
sceneHandler.getScene().add(player);

// Start the game loop
function gameLoop() {
    // Update movement
    movement.update(sceneHandler.getCamera(), player, weapons);

    // Update weapons
    weapons.update();

    // Update HUD with current game state
    const currentWeapon = weapons.getCurrentWeapon();
    hud.update(
        movement.getThrustEnergy(),
        currentWeapon,
        currentWeapon?.currentAmmo,
        currentWeapon?.maxAmmo,
        false // isReloading (we'll update this when reloading)
    );

    // Render the scene
    sceneHandler.render();

    // Continue the game loop
    requestAnimationFrame(gameLoop);
}

// Start the game loop
gameLoop();

// Hide loading screen when everything is ready
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
    }
});