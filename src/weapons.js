// Weapons system for Black Ops 3 web remake
import * as THREE from 'three';

let scene;
let weapons = [];
let currentWeaponIndex = 0;
let isReloading = false;
let reloadStartTime = 0;

// Weapon catalog with stats
const weaponCatalog = {
    assaultRifle: {
        name: "Assault Rifle",
        damage: 35,
        fireRate: 600, // bullets per minute
        spread: 0.02,
        recoil: 0.1,
        maxAmmo: 30,
        reloadTime: 2.5,
        projectileSpeed: 100,
        hitscan: true
    },
    shotgun: {
        name: "Shotgun",
        damage: 80,
        fireRate: 120, // bullets per minute
        spread: 0.1,
        recoil: 0.3,
        maxAmmo: 8,
        reloadTime: 1.5,
        projectileSpeed: 100,
        hitscan: true
    },
    sniper: {
        name: "Sniper",
        damage: 150,
        fireRate: 60, // bullets per minute
        spread: 0.005,
        recoil: 0.5,
        maxAmmo: 5,
        reloadTime: 3.0,
        projectileSpeed: 200,
        hitscan: true
    }
};

export function initWeapons(sceneRef) {
    scene = sceneRef;

    // Initialize weapons
    weapons = Object.keys(weaponCatalog).map(key => ({
        ...weaponCatalog[key],
        key: key,
        currentAmmo: weaponCatalog[key].maxAmmo,
        lastFireTime: 0
    }));

    return {
        update: updateWeapons,
        getWeapon: getWeapon,
        getCurrentWeapon: getCurrentWeapon,
        switchWeapon: switchWeapon,
        shoot: shoot,
        reload: reload
    };
}

export function updateWeapons() {
    // Update reloading state
    if (isReloading && Date.now() - reloadStartTime > weapons[currentWeaponIndex].reloadTime * 1000) {
        isReloading = false;
        weapons[currentWeaponIndex].currentAmmo = weapons[currentWeaponIndex].maxAmmo;
    }
}

export function getWeapon(weaponKey) {
    return weapons.find(w => w.key === weaponKey);
}

export function getCurrentWeapon() {
    return weapons[currentWeaponIndex];
}

export function switchWeapon(direction) {
    currentWeaponIndex = (currentWeaponIndex + direction + weapons.length) % weapons.length;
}

export function shoot(camera, raycaster, movement) {
    if (isReloading || !camera || !raycaster) return;

    const weapon = weapons[currentWeaponIndex];

    // Check if enough time has passed since last shot
    if (Date.now() - weapon.lastFireTime < 60000 / weapon.fireRate) {
        return;
    }

    // Update last fire time
    weapon.lastFireTime = Date.now();

    // Handle hitscan weapons
    if (weapon.hitscan) {
        const ray = new THREE.Raycaster();
        ray.setFromCamera(new THREE.Vector2(0, 0), camera); // Center of screen

        // Add some spread to the shot
        const spread = weapon.spread;
        const spreadX = (Math.random() - 0.5) * spread;
        const spreadY = (Math.random() - 0.5) * spread;

        // Apply spread to the ray direction
        const direction = camera.getWorldDirection(new THREE.Vector3());
        direction.x += spreadX;
        direction.y += spreadY;
        direction.normalize();

        ray.ray.direction.copy(direction);

        // Check for collisions
        const intersects = ray.intersectObjects(scene.children, true);

        if (intersects.length > 0) {
            // Handle hit
            const hitObject = intersects[0].object;

            // Create muzzle flash effect
            createMuzzleFlash(intersects[0].point, camera);

            // Apply damage if it's a player or enemy
            if (hitObject.userData && hitObject.userData.isPlayer) {
                // Handle player hit
                console.log(`Hit player with ${weapon.name} for ${weapon.damage} damage`);
            } else {
                // Handle environment hit
                console.log(`Hit environment with ${weapon.name}`);
            }
        } else {
            // Create muzzle flash at distance
            const endPoint = new THREE.Vector3().copy(camera.position)
                .add(direction.clone().multiplyScalar(100));
            createMuzzleFlash(endPoint, camera);
        }
    }
}

export function reload() {
    if (isReloading || weapons[currentWeaponIndex].currentAmmo === weapons[currentWeaponIndex].maxAmmo) {
        return;
    }

    isReloading = true;
    reloadStartTime = Date.now();
}

function createMuzzleFlash(position, camera) {
    // Create a simple muzzle flash effect
    const flashGeometry = new THREE.SphereGeometry(0.1, 8, 8);
    const flashMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const flash = new THREE.Mesh(flashGeometry, flashMaterial);

    flash.position.copy(position);
    scene.add(flash);

    // Remove the flash after a short time
    setTimeout(() => {
        scene.remove(flash);
    }, 50);
}