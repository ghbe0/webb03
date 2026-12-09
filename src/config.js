// Game configuration and constants
export const CONFIG = {
    // Movement settings
    MOVEMENT: {
        WALK_SPEED: 4.0,
        SPRINT_SPEED: 6.0,
        JUMP_FORCE: 8.0,
        GRAVITY: 9.81,
        FRICTION: 0.8,
        AIR_FRICTION: 0.95,
        STEP_SIZE: 0.5,
        CROUCH_HEIGHT: 0.9,
        STAND_HEIGHT: 1.8,
        SLIDE_SPEED: 3.0
    },

    // Thrust settings
    THRUST: {
        MAX_ENERGY: 100,
        RECHARGE_RATE: 20, // Energy per second
        USAGE_RATE: 30, // Energy per second when using
        JUMP_BOOST: 15.0,
        THRUST_JUMP_COOLDOWN: 2.0
    },

    // Camera settings
    CAMERA: {
        FOV: 75,
        NEAR_PLANE: 0.1,
        FAR_PLANE: 1000.0,
        MOUSE_SENSITIVITY: 0.002
    },

    // Physics settings
    PHYSICS: {
        PLAYER_HEIGHT: 1.8,
        PLAYER_RADIUS: 0.3,
        GROUND_CHECK_DISTANCE: 0.5
    },

    // Rendering settings
    RENDERING: {
        RESOLUTION_SCALE: 1.0,
        SHADOW_MAP_SIZE: 2048
    }
};

// Export individual constants for easy importing
export const {
    MOVEMENT,
    THRUST,
    CAMERA,
    PHYSICS,
    RENDERING
} = CONFIG;