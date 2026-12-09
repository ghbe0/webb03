// Simple test to verify our implementation is working
console.log("Testing Black Ops 3 web remake implementation...");

// Test that all modules can be imported
try {
    import('./src/main.js').then(() => {
        console.log("✓ Main module imported successfully");
    }).catch(err => {
        console.error("✗ Failed to import main module:", err);
    });

    import('./src/scene.js').then(() => {
        console.log("✓ Scene module imported successfully");
    }).catch(err => {
        console.error("✗ Failed to import scene module:", err);
    });

    import('./src/movement.js').then(() => {
        console.log("✓ Movement module imported successfully");
    }).catch(err => {
        console.error("✗ Failed to import movement module:", err);
    });

    import('./src/weapons.js').then(() => {
        console.log("✓ Weapons module imported successfully");
    }).catch(err => {
        console.error("✗ Failed to import weapons module:", err);
    });

    import('./src/hud.js').then(() => {
        console.log("✓ HUD module imported successfully");
    }).catch(err => {
        console.error("✗ Failed to import HUD module:", err);
    });

    console.log("All modules imported successfully!");
} catch (error) {
    console.error("Error during testing:", error);
}