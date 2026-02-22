const modAPI = window.survevModAPI

let funModeEnabled = false;
// yea I know you dont need an external host but I dont feel like
// using my brain juices to set that up for this... so github pages for the win!
const sounds = {
    kill: [
        'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-sounds/kill1.mp3',
        "https://chickenpoo351.github.io/survevModAPI-Example/player-kill-sounds/kill2.mp3",
        'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-sounds/kill3.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-sounds/kill4.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-sounds/kill5.mp3',
    ],
    death: [
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death1.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death2.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death3.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death4.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death5.mp3',
        'https://chickenpoo351.github.io/survevModAPI-Example/player-death-sounds/death6.mp3',
    ]
}

const killImages = [
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill1.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill2.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill3.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill4.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill5.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill6.gif',
    'https://chickenpoo351.github.io/survevModAPI-Example/player-kill-effects/kill7.gif',
]

function playRandomSound(type) {
    const pool = sounds[type];
    if (!pool || pool.length === 0) return;
    const index = Math.floor(Math.random() * pool.length);
    const audio = new Audio(pool[index]);
    audio.play();
}

function showRandomKillImage() {
    const index = Math.floor(Math.random() * killImages.length);
    const img = document.createElement("img");
    img.src = killImages[index];
    img.style.position = "absolute";
    img.style.top = `${Math.random() * 80}%`;
    img.style.left = `${Math.random() * 80}%`;
    img.style.zIndex = 9999;
    img.style.maxWidth = "200px";
    img.style.pointerEvents = "none";
    document.body.appendChild(img);
    setTimeout(() => img.remove(), 2000);
}

function showDeathImage() {
    const index = Math.floor(Math.random() * killImages.length);
    const img = document.createElement("img");
    img.src = killImages[index];
    img.style.position = "fixed";
    img.style.top = "5%";
    img.style.left = "5%";
    img.style.width = "90%";
    img.style.height = "90%";
    img.style.objectFit = "contain";
    img.style.zIndex = "99999";
    img.style.pointerEvents = "none";
    img.style.borderRadius = "12px";
    document.body.appendChild(img);
    setTimeout(() => img.remove(), 2000);
}


// I just copied this from one of my other mods so yea...
// this could probably be far smaller since only one toggle is needed lol
const modalSettingsBody = document.querySelector('#modal-settings-body');

modalSettingsBody.style.cssText = `
  max-height: 80vh;
  overflow-y: auto;
`

function createSectionHeader(text) {
    const p = document.createElement('p');
    p.className = 'modal-settings-checkbox-text';
    p.textContent = text;
    return p;
}

function createUIToggle(checkBoxId, textContent) {
    if (document.getElementById(checkBoxId)) return null;

    let tempUIToggleCreation = document.createElement('div');
    tempUIToggleCreation.className = 'modal-settings-item';

    let tempCheckBox = document.createElement('input');
    tempCheckBox.type = 'checkbox';
    tempCheckBox.id = checkBoxId;

    const tempText = document.createElement('p');
    tempText.className = 'modal-settings-checkbox-text';
    tempText.textContent = textContent;

    tempUIToggleCreation.appendChild(tempCheckBox);
    tempUIToggleCreation.appendChild(tempText);

    return { tempCheckBox, tempUIToggleCreation }
}

let settingUINodes = [];

const checkBoxModHeader = createSectionHeader('Chicken\'s Client Options');
settingUINodes.push(checkBoxModHeader);

const funmodeToggle = createUIToggle('funmode-checkbox', 'Fun Mode (warning: very cringe and it doesnt even have good memes :p)');
const funmodeToggleDiv = funmodeToggle.tempUIToggleCreation;
const funmodeCheckBox = funmodeToggle.tempCheckBox;
settingUINodes.push(funmodeToggleDiv);

function injectModSettingsUI({ containerSelector, findAnchor, nodes }) {
    const container = document.querySelector(containerSelector);
    if (!container) return false;

    const anchor = findAnchor(container);
    if (!anchor) return false;

    anchor.after(...nodes);
    return true;
}

injectModSettingsUI({ containerSelector: '#modal-settings-body', findAnchor: (container) => [...container.children].find(div => div.querySelector('input#anonPlayerNames')), nodes: settingUINodes });

function updateFunMode() {
    funModeEnabled = funmodeCheckBox.checked ? true : false;
}

funmodeCheckBox.addEventListener('change', updateFunMode);

let sessionStats = {};
let lifetimeStats = {};
const stored = localStorage.getItem("weaponStats");

if (stored) {
    lifetimeStats = JSON.parse(stored);
} else {
    lifetimeStats = {}
}

lifeTimeStats = document.createElement('a');
lifeTimeStats.className = 'footer-after';
lifeTimeStats.style.cursor = 'pointer';
lifeTimeStats.id = 'lifetime-stats-button';
lifeTimeStats.textContent = 'View Lifetime Stats';

lifeTimeStats.addEventListener('click', () => {
    showLifetimeStats();
})

document.getElementById('start-bottom-middle').appendChild(lifeTimeStats);

let sessionPanel;

function createSessionPanel() {
    sessionPanel = document.createElement("div");
    sessionPanel.style.position = "fixed";
    sessionPanel.style.top = "10vh";
    sessionPanel.style.left = "10px";
    sessionPanel.style.background = "rgba(0,0,0,0.6)";
    sessionPanel.style.color = "white";
    sessionPanel.style.padding = "10px";
    sessionPanel.style.borderRadius = "8px";
    sessionPanel.style.fontSize = "12px";
    sessionPanel.style.zIndex = 9999;
    sessionPanel.style.display = "none";
    document.body.appendChild(sessionPanel);
}

createSessionPanel();

function updateSessionPanel() {
    if (!sessionPanel) return;

    let html = "<b>Session Stats</b><br>";
    let totalKills = 0;

    for (const weapon in sessionStats) {
        const { kills, ammoUsed } = sessionStats[weapon];
        totalKills += kills;

        html += `${weapon}: ${kills} Kills | ${ammoUsed} Ammo used<br>`;
    }

    html += `<br>Total: ${totalKills} Kills`;
    sessionPanel.innerHTML = html;
}

updateSessionPanel();

let modal;

function showLifetimeStats() {
    modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.top = "50%";
    modal.style.left = "50%";
    modal.style.transform = "translate(-50%, -50%)";
    modal.style.background = "#1e1e1e";
    modal.style.color = "white";
    modal.style.padding = "20px";
    modal.style.borderRadius = "10px";
    modal.style.zIndex = 99999;
    modal.style.maxHeight = "70vh";
    modal.style.overflowY = "auto";
    modal.style.minWidth = "30vh";

    let html = "<h3>Lifetime Weapon Stats</h3>";

    for (const weapon in lifetimeStats) {
        const { kills, ammoUsed } = lifetimeStats[weapon];

        html += `
            <div style="margin-bottom:10px">
                <b>${weapon}</b><br>
                Kills: ${kills}<br>
                Ammo Used: ${ammoUsed}<br>
            </div>
        `;
    }

    html += `<button id="closeStats">Close</button>`;
    modal.innerHTML = html;

    document.body.appendChild(modal);

    document.getElementById("closeStats")
        .addEventListener("click", () => modal.remove());
}

function ensureWeapon(container, weaponType) {
    if (!container[weaponType]) {
        container[weaponType] = {
            kills: 0,
            ammoUsed: 0,
        }
    }
}

let killAmount = 0;

modAPI.onLocalPlayerKill(() => {
    const kills = modAPI.getLocalPlayerKills();
    const weapon = modAPI.getLocalPlayerCurrentEquippedWeapon();
    const oldKillAmount = killAmount;
    killAmount = kills.totalKills;

    ensureWeapon(sessionStats, weapon.weaponType);
    ensureWeapon(lifetimeStats, weapon.weaponType);
    sessionStats[weapon.weaponType].kills++;
    lifetimeStats[weapon.weaponType].kills++;
    updateSessionPanel();
    if (!funModeEnabled) return;
    if (killAmount > oldKillAmount) {
        playRandomSound('kill');
        showRandomKillImage();
    }
});

modAPI.onLocalPlayerWeaponAmmoUsed(() => {
    const data = modAPI.getLocalPlayerWeaponAmmoUsed();

    ensureWeapon(sessionStats, data.weaponType);
    ensureWeapon(lifetimeStats, data.weaponType);
    sessionStats[data.weaponType].ammoUsed += data.ammoUsed;
    lifetimeStats[data.weaponType].ammoUsed += data.ammoUsed;
    updateSessionPanel();
});

function saveLifetimeStats() {
    localStorage.setItem(
        "weaponStats",
        JSON.stringify(lifetimeStats)
    );
}

modAPI.onGameEnd(() => {
    killAmount = 0;
    saveLifetimeStats();
    sessionPanel.style.display = "none";
    updateSessionPanel();
});

modAPI.onGameStart(() => {
    sessionStats = {};
    sessionPanel.style.display = "";
    updateSessionPanel();
})

modAPI.onLocalPlayerDeath(() => {
    if (funModeEnabled) {
        playRandomSound('death');
        showDeathImage();
        updateSessionPanel();
    }
    console.log('you better be working')
})