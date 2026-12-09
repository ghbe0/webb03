// Movement system for Black Ops 3 web remake
import * as THREE from 'three';

let scene;
let player;
let camera;
let keys = {};
let isJumping = false;
let isCrouching = false;
let isSprinting = false;
let thrustEnergy = 100;
let lastThrustTime = 0;
let wallRunning = false;
let wallRunDirection = new THREE.Vector3();
let wallRunStartTime = 0;

// Configuration
const config = {
    movement: {
        speed: 5.0,
        sprintSpeed: 8.0,
        jumpForce: 10.0,
        gravity: 9.81,
        crouchHeight: 1.0,
        standHeight: 2.0
    },
    thrust: {
        energyConsumption: 20, // Energy consumed per thrust
        rechargeRate: 5,       // Energy recharged per second
        maxEnergy: 100,
        thrustForce: 15.0,
        minThrustInterval: 200 // Minimum time between thrusts (ms)
    }
};

export function initMovement(sceneRef) {
    scene = sceneRef;

    // Initialize player and camera (these would be set up in scene.js)
    // For now, we'll create placeholder objects

    return {
        update: updateMovement,
        getThrustEnergy: () => thrustEnergy,
        isWallRunning: () => wallRunning,
        getCurrentCamera: () => camera
    };
}

export function updateMovement(cameraRef, playerRef, weapons) {
    camera = cameraRef;
    player = playerRef;

    if (!camera || !player) return;

    // Handle keyboard input for movement
    const velocity = new THREE.Vector3();

    // Get forward and right vectors from camera
    const forward = new THREE.Vector3(0, 0, -1);
    forward.applyQuaternion(camera.quaternion);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3(1, 0, 0);
    right.applyQuaternion(camera.quaternion);
    right.y = 0;
    right.normalize();

    // Handle movement
    if (keys['w'] || keys['W']) {
        velocity.add(forward.clone().multiplyScalar(config.movement.speed));
    }
    if (keys['s'] || keys['S']) {
        velocity.add(forward.clone().multiplyScalar(-config.movement.speed));
    }
    if (keys['a'] || keys['A']) {
        velocity.add(right.clone().multiplyScalar(-config.movement.speed));
    }
    if (keys['d'] || keys['D']) {
        velocity.add(right.clone().multiplyScalar(config.movement.speed));
    }

    // Handle sprinting
    if ((keys['Shift'] || keys['shift']) && !isCrouching) {
        velocity.multiplyScalar(config.movement.sprintSpeed / config.movement.speed);
        isSprinting = true;
    } else {
        isSprinting = false;
    }

    // Handle crouching
    if (keys['Control'] || keys['control']) {
        isCrouching = true;
        player.scale.set(1, 0.5, 1); // Crouch the player
    } else {
        isCrouching = false;
        player.scale.set(1, 1, 1); // Stand up
    }

    // Handle jumping
    if ((keys[' '] || keys['Spacebar']) && !isJumping) {
        velocity.y = config.movement.jumpForce;
        isJumping = true;
    }

    // Handle thrust jump
    if (keys['e'] || keys['E']) {
        handleThrustJump(velocity);
    }

    // Apply gravity
    velocity.y -= config.movement.gravity * 0.016; // Assuming 60fps

    // Update player position
    player.position.add(velocity.clone().multiplyScalar(0.016));

    // Handle wall running
    handleWallRunning();

    // Update thrust energy (recharge)
    updateThrustEnergy();
}

function handleThrustJump(velocity) {
    if (thrustEnergy >= config.thrust.energyConsumption &&
        Date.now() - lastThrustTime > config.thrust.minThrustInterval) {

        thrustEnergy -= config.thrust.energyConsumption;
        lastThrustTime = Date.now();

        // Apply thrust in the direction of the camera
        const thrustDirection = new THREE.Vector3(0, 0, -1);
        thrustDirection.applyQuaternion(camera.quaternion);
        thrustDirection.multiplyScalar(config.thrust.thrustForce);

        velocity.add(thrustDirection);
    }
}

function updateThrustEnergy() {
    // Recharge thrust energy over time
    if (thrustEnergy < config.thrust.maxEnergy) {
        thrustEnergy += config.thrust.rechargeRate * 0.016; // Assuming 60fps
        if (thrustEnergy > config.thrust.maxEnergy) {
            thrustEnergy = config.thrust.maxEnergy;
        }
    }
}

function handleWallRunning() {
    // Wall running logic would go here
    // This is a simplified version - in a full implementation,
    // you'd check for wall collisions and enable wall running
    if (wallRunning && Date.now() - wallRunStartTime > 5000) { // 5 second wall run
        wallRunning = false;
    }
}

// Keyboard event handlers
export function onKeyDown(event) {
    keys[event.key] = true;
}

export function onKeyUp(event) {
    keys[event.key] = false;
}

export function getThrustEnergy() {
    return thrustEnergy;
}

export function isWallRunning() {
    return wallRunning;
}