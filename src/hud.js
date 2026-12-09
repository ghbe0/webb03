// HUD system for Black Ops 3 web remake
let crosshairElement;
let thrustBarContainer;
let thrustBarFill;
let weaponInfoElement;
let reloadIndicator;

export function initHUD() {
    // Create HUD elements if they don't exist
    if (!document.getElementById('crosshair')) {
        crosshairElement = document.createElement('div');
        crosshairElement.id = 'crosshair';
        document.body.appendChild(crosshairElement);
    } else {
        crosshairElement = document.getElementById('crosshair');
    }

    if (!document.getElementById('thrust-bar-container')) {
        thrustBarContainer = document.createElement('div');
        thrustBarContainer.id = 'thrust-bar-container';
        document.body.appendChild(thrustBarContainer);

        thrustBarFill = document.createElement('div');
        thrustBarFill.id = 'thrust-bar-fill';
        thrustBarContainer.appendChild(thrustBarFill);
    } else {
        thrustBarContainer = document.getElementById('thrust-bar-container');
        thrustBarFill = document.getElementById('thrust-bar-fill');
    }

    if (!document.getElementById('weapon-info')) {
        weaponInfoElement = document.createElement('div');
        weaponInfoElement.id = 'weapon-info';
        document.body.appendChild(weaponInfoElement);
    } else {
        weaponInfoElement = document.getElementById('weapon-info');
    }

    if (!document.getElementById('reload-indicator')) {
        reloadIndicator = document.createElement('div');
        reloadIndicator.id = 'reload-indicator';
        document.body.appendChild(reloadIndicator);
    } else {
        reloadIndicator = document.getElementById('reload-indicator');
    }

    return {
        update: updateHUD
    };
}

export function updateHUD(thrustEnergy, currentWeapon, ammo, maxAmmo, isReloading) {
    // Update crosshair (always visible)
    // Crosshair is positioned by CSS

    // Update thrust bar
    if (thrustBarFill) {
        thrustBarFill.style.width = `${thrustEnergy}%`;
    }

    // Update weapon info
    if (weaponInfoElement) {
        weaponInfoElement.innerHTML = `
            <div>Weapon: ${currentWeapon?.name || 'None'}</div>
            <div>Ammo: ${ammo}/${maxAmmo}</div>
        `;
    }

    // Update reload indicator
    if (reloadIndicator) {
        if (isReloading) {
            reloadIndicator.style.display = 'block';
            reloadIndicator.textContent = `RELOADING...`;
        } else {
            reloadIndicator.style.display = 'none';
        }
    }
}