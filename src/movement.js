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
let slideVelocity = new THREE.Vector3();

// Configuration
const config = {
    movement: {
        speed: 5.0,
        sprintSpeed: 8.0,
        jumpForce: 10.0,
        gravity: 9.81,
        crouchHeight: 1.0,
        standHeight: 2.0,
        slideSpeed: 3.0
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
        camera.position.y = config.movement.crouchHeight;
    } else {
        isCrouching = false;
        player.scale.set(1, 1, 1); // Stand up
        camera.position.y = config.movement.standHeight;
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

    // Handle sprint-to-slide momentum
    if ((keys['Shift'] || keys['shift']) && !isCrouching) {
        // Add momentum when sprinting to slide
        slideVelocity.add(velocity.clone().multiplyScalar(0.1));
        velocity.multiplyScalar(config.movement.slideSpeed / config.movement.speed);
    } else {
        // Gradually reduce slide momentum
        slideVelocity.multiplyScalar(0.8);
    }

    // Apply gravity
    velocity.y -= config.movement.gravity * 0.016; // Assuming 60fps

    // Update player position
    player.position.add(velocity.clone().multiplyScalar(0.016));

    // Apply slide momentum to position
    player.position.add(slideVelocity.clone().multiplyScalar(0.016));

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
    // Simple wall running detection - in a real implementation,
    // this would check for collisions with vertical surfaces

    // This is a basic implementation that demonstrates the concept
    if (wallRunning && Date.now() - wallRunStartTime > 5000) { // 5 second wall run
        wallRunning = false;
    }

    // Wall running detection logic would go here in a full implementation
    // For now, we'll simulate it by checking if player is near a wall
    // and allow wall running if they're moving toward it

    // This would require actual collision detection with the environment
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

// Additional movement utility functions
export function setPlayerPosition(position) {
    if (player) {
        player.position.copy(position);
    }
}

export function getPlayerPosition() {
    return player ? player.position.clone() : new THREE.Vector3();
}

export function resetPlayer() {
    if (player) {
        player.position.set(0, 1, 0);
        slideVelocity.set(0, 0, 0);
        wallRunning = false;
    }
}