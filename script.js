// ==========================================
// HTML ELEMENT REFERENCES & STATE
// ==========================================

const divisionSelectionMenu = document.getElementById("divisionSelector");
const informationPanel = document.getElementById("infoBox");
const regimentBoxes = document.querySelectorAll(".regimentBox");
const divisionTypeButtons = document.querySelectorAll(".divisionButton");
const statValueElements = document.querySelectorAll("#infoBox [data-stat]");

const divEditImage = document.getElementById("divEditImage");
const hoi4Logo = document.getElementById("hoi4Logo");
const helpTextElement = document.getElementById("helpText");

const HELP_MESSAGES = {
  default:
    "This is the information/help menu. Hover over an element, and this box will explain what each of them means.",
  statsMenu:
    "This is the stats page. Each battalion you add will modify the stats on this menu. Soft attack is your divisions strength against unarmored divisions. Hard attack is the strength against armored divisions. Combat width is how much space your division takes up in a battle. Try to deal as much attack with as low width as possible.",
  battalionSelector:
    "This is where you select a battalion. It displays what battalion this specific square holds. There can only be one battalion type per column. Pressing this button opens the battalion selector menu, where you can choose the battalion of your choice. Depending on what battalion you choose, its stats will affect the stat menu accordingly.",
  backButton:
    "Goes back to the stat menu and closes the battalion selector.",
  divisionButton:
    "This is a battalion. Each one has different stats, which you can see on the stat menu.",
  hoi4Logo:
    "Hearts of Iron IV is a grand strategy WW2 historical and political simulator. This program is a simulation of the in-game Division Editor, where you design military divisions for use for wars in-game.",
};

const divisionTypes = [
  "infantry",
  "mechanized",
  "artillery",
  "cavalry",
  "medium-tank",
  "mountaineer",
  "anti-air",
  "ranger",
  "motorized",
  "anti-tank",
];

// organized in order of Speed, HP, Org, Recov., Weight, Supply, Width, Manpower, Training, Equipment(Is an array for some units), Soft Attack, Hard Attack, Air Attack, Defence, Breakthrough, Pierce, Hardness, Fuel Capacity, Fuel Usage, Production cost
const divisionStats = [
  // [0] "infantry"
  {
    Speed: 4.0,
    HP: 25.0,
    Org: 60,
    "Recov.": 0.3,
    Weight: 0.5,
    Supply: 0.06,
    Width: 2.0,
    Manpower: 1000,
    Training: 90,
    Equipment: ["100 Infantry Equipment"],
    "Soft Attack": 3.0,
    "Hard Attack": 0.5,
    "Air Attack": 0,
    Defence: 20.0,
    Breakthrough: 2.0,
    Pierce: 1,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 43.0,
  },
  // [1] "mechanized"
  {
    Speed: null,
    HP: 30.0,
    Org: 60,
    "Recov.": 0.3,
    Weight: 1.0,
    Supply: 0.14,
    Width: 2.0,
    Manpower: 1200,
    Training: 120,
    Equipment: ["100 Infantry Equipment", "40 Mechanized"],
    "Soft Attack": 3.3,
    "Hard Attack": 2.5,
    "Air Attack": 0,
    Defence: 46.0,
    Breakthrough: 8.0,
    Pierce: 12,
    Hardness: 0.6,
    "Fuel Capacity": 115.2,
    "Fuel Usage": 2.4,
    "Production cost": 363.0,
  },
  // [2] "artillery"
  {
    Speed: 4.0,
    HP: 0.6,
    Org: 0,
    "Recov.": 0.1,
    Weight: 0.5,
    Supply: 0.21,
    Width: 3.0,
    Manpower: 500,
    Training: 120,
    Equipment: ["24 Artillery"],
    "Soft Attack": 25,
    "Hard Attack": 2.0,
    "Air Attack": 0,
    Defence: 10.0,
    Breakthrough: 6.0,
    Pierce: 5,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 84.0,
  },
  // [3] "cavalry"
  {
    Speed: 6.4,
    HP: 25.0,
    Org: 70,
    "Recov.": 0.3,
    Weight: 0.5,
    Supply: 0.06,
    Width: 2.0,
    Manpower: 1000,
    Training: 120,
    Equipment: ["120 Infantry Equipment"],
    "Soft Attack": 3.0,
    "Hard Attack": 0.5,
    "Air Attack": 0,
    Defence: 20.0,
    Breakthrough: 2.0,
    Pierce: 1,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 51.6,
  },
  // [4] "medium-tank"
  {
    Speed: null,
    HP: 2.0,
    Org: 10,
    "Recov.": 0.3,
    Weight: 1.25,
    Supply: 0.25,
    Width: 2.0,
    Manpower: 500,
    Training: 180,
    Equipment: ["50 Medium Tanks"],
    "Soft Attack": 19,
    "Hard Attack": 14,
    "Air Attack": 0,
    Defence: 5,
    Breakthrough: 41.4,
    Pierce: 61,
    Hardness: 0.9,
    "Fuel Capacity": 172.8,
    "Fuel Usage": 3.6,
    "Production cost": 600,
  },
  // [5] "mountaineer"
  {
    Speed: 4.0,
    HP: 20.0,
    Org: 70,
    "Recov.": 0.4,
    Weight: 0.5,
    Supply: 0.05,
    Width: 2.0,
    Manpower: 1000,
    Training: 120,
    Equipment: ["140 Infantry Equipment"],
    "Soft Attack": 3.0,
    "Hard Attack": 0.5,
    "Air Attack": 0,
    Defence: 20.0,
    Breakthrough: 2.6,
    Pierce: 1,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 60.2,
  },
  // [6] "anti-air"
  {
    Speed: 4.0,
    HP: 0.6,
    Org: 0,
    "Recov.": 0.1,
    Weight: 0.5,
    Supply: 0.1,
    Width: 1.0,
    Manpower: 500,
    Training: 120,
    Equipment: ["36 Anti-Air"],
    "Soft Attack": 3.0,
    "Hard Attack": 7.0,
    "Air Attack": 19.0,
    Defence: 4.0,
    Breakthrough: 1.0,
    Pierce: 25,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 144.0,
  },
  // [7] "ranger"
  {
    Speed: 4.0,
    HP: 20.0,
    Org: 70,
    "Recov.": 0.4,
    Weight: 0.5,
    Supply: 0.05,
    Width: 2.0,
    Manpower: 1000,
    Training: 120,
    Equipment: ["140 Infantry Equipment"],
    "Soft Attack": 3.0,
    "Hard Attack": 0.5,
    "Air Attack": 0,
    Defence: 20.0,
    Breakthrough: 2.6,
    Pierce: 1,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 60.2,
  },
  // [8] "motorized"
  {
    Speed: 12.0,
    HP: 25.0,
    Org: 60,
    "Recov.": 0.3,
    Weight: 0.75,
    Supply: 0.065,
    Width: 2.0,
    Manpower: 1200,
    Training: 90,
    Equipment: ["100 Infantry Equipment", "35 Truck"],
    "Soft Attack": 3.0,
    "Hard Attack": 0.5,
    "Air Attack": 0,
    Defence: 20.0,
    Breakthrough: 7.0,
    Pierce: 1,
    Hardness: 0.1,
    "Fuel Capacity": 57.6,
    "Fuel Usage": 1.2,
    "Production cost": 130.5,
  },
  // [9] "anti-tank"
  {
    Speed: 4.0,
    HP: 0.6,
    Org: 0,
    "Recov.": 0,
    Weight: 0.5,
    Supply: 0.1,
    Width: 1.0,
    Manpower: 500,
    Training: 120,
    Equipment: ["36 Anti-Tank"],
    "Soft Attack": 4.0,
    "Hard Attack": 20.0,
    "Air Attack": 0,
    Defence: 4.0,
    Breakthrough: 0,
    Pierce: 60.0,
    Hardness: 0,
    "Fuel Capacity": 0,
    "Fuel Usage": 0,
    "Production cost": 144.0,
  },
];

let selectedDivisionIndex;
let selectedDivisionColumn;

// division[columnIndex][divisionIndex] stores the unit name string or null.
let division = [
  [null, null, null, null, null],
  [null, null, null, null, null],
  [null, null, null, null, null],
  [null, null, null, null, null],
  [null, null, null, null, null],
];

let isInformationPanelOpen = true;

// ==========================================
// INITIALIZATION & EVENT LISTENERS
// ==========================================

renderDivisionGrid();
updateCursors();
updateInfoBoxStats();
setupHoverHelp();

// Detect when a grid square is left-clicked or right-clicked.
regimentBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const divisionIndex = Number(box.dataset.index);
    const columnIndex = Number(box.dataset.column);

    selectedDivisionIndex = divisionIndex;
    selectedDivisionColumn = columnIndex;

    openMenu(divisionIndex, columnIndex);
  });

  box.addEventListener("contextmenu", (event) => {
    event.preventDefault();

    const divisionIndex = Number(box.dataset.index);
    const columnIndex = Number(box.dataset.column);

    removeBattalion(divisionIndex, columnIndex);
  });
});

// Detect when the user selects a unit type from the division selection menu.
divisionTypeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedUnitType = button.dataset.unit;

    console.log("The division type selected is: " + selectedUnitType);

    updateGrid(selectedUnitType);
  });
});

// ==========================================
// CONTEXTUAL HELP BAR (#helpPanel)
// ==========================================

function setHelpMessage(message) {
  if (!helpTextElement) return;
  helpTextElement.textContent = message || HELP_MESSAGES.default;
}

function getHelpMessageForTarget(target) {
  if (!target || !(target instanceof Element)) return HELP_MESSAGES.default;

  if (target.closest("#backButton, .backButton")) {
    return HELP_MESSAGES.backButton;
  }
  if (target.closest(".divisionButton")) {
    return HELP_MESSAGES.divisionButton;
  }
  if (target.closest(".regimentBox")) {
    return HELP_MESSAGES.battalionSelector;
  }
  if (target.closest("#hoi4Logo, .hoi4Logo")) {
    return HELP_MESSAGES.hoi4Logo;
  }
  if (target.closest("#infoBox, .infoBox")) {
    return HELP_MESSAGES.statsMenu;
  }

  return HELP_MESSAGES.default;
}

function setupHoverHelp() {
  setHelpMessage(HELP_MESSAGES.default);

  document.addEventListener("mouseover", (event) => {
    setHelpMessage(getHelpMessageForTarget(event.target));
  });

  document.addEventListener("mouseout", (event) => {
    // When moving between elements, mouseover will immediately set the new target's message;
    // when leaving the document/window, reset to default.
    if (!event.relatedTarget) {
      setHelpMessage(HELP_MESSAGES.default);
    } else {
      setHelpMessage(getHelpMessageForTarget(event.relatedTarget));
    }
  });
}

// ==========================================
// STATS CALCULATION & INFO BOX RENDERING
// ==========================================

function getUnitStats(unitType) {
  const typeIndex = divisionTypes.indexOf(unitType);
  if (typeIndex === -1) return null;
  return divisionStats[typeIndex] || null;
}

function toNumeric(val) {
  return typeof val === "number" && !Number.isNaN(val) ? val : 0;
}

function calculateDivisionSpeed(placedUnits) {
  const speeds = placedUnits
    .map((u) => u.Speed)
    .filter(
      (speed) => typeof speed === "number" && !Number.isNaN(speed) && speed > 0
    );

  if (speeds.length === 0) return 0;
  return Math.min(...speeds);
}

function calculateDivisionTotals() {
  const placedUnits = [];
  for (let col = 0; col < division.length; col++) {
    for (let row = 0; row < division[col].length; row++) {
      const unitType = division[col][row];
      if (unitType) {
        const stats = getUnitStats(unitType);
        if (stats) placedUnits.push(stats);
      }
    }
  }

  const count = placedUnits.length;
  const sumStat = (key) =>
    placedUnits.reduce((acc, u) => acc + toNumeric(u[key]), 0);
  const avgStat = (key) => (count > 0 ? sumStat(key) / count : 0);

  const equipmentSet = new Set();
  placedUnits.forEach((u) => {
    if (Array.isArray(u.Equipment)) {
      u.Equipment.forEach((eq) => equipmentSet.add(eq));
    }
  });

  return {
    Speed: calculateDivisionSpeed(placedUnits),
    HP: sumStat("HP"),
    Org: avgStat("Org"),
    "Recov.": avgStat("Recov."),
    Weight: sumStat("Weight"),
    Supply: sumStat("Supply"),
    Width: sumStat("Width"),
    Manpower: sumStat("Manpower"),
    Training: sumStat("Training"),
    Equipment:
      equipmentSet.size > 0 ? Array.from(equipmentSet).join(", ") : "—",
    "Soft Attack": sumStat("Soft Attack"),
    "Hard Attack": sumStat("Hard Attack"),
    "Air Attack": sumStat("Air Attack"),
    Defence: sumStat("Defence"),
    Breakthrough: sumStat("Breakthrough"),
    Pierce: sumStat("Pierce"),
    Hardness: avgStat("Hardness"),
    "Fuel Capacity": sumStat("Fuel Capacity"),
    "Fuel Usage": sumStat("Fuel Usage"),
    "Production cost": sumStat("Production cost"),
  };
}

function formatStatDisplay(statName, value) {
  switch (statName) {
    case "Speed":
      return `${Number(value).toFixed(1)} km/h`;
    case "Recov.":
      return Number(value).toFixed(2);
    case "Hardness":
      return `${(Number(value) * 100).toFixed(1)}%`;
    case "Manpower":
    case "Training":
    case "Width":
    case "Production cost":
      return Math.round(Number(value)).toLocaleString();
    case "Equipment":
      return String(value);
    default:
      return Number(value).toFixed(1);
  }
}

function updateInfoBoxStats() {
  const totals = calculateDivisionTotals();

  statValueElements.forEach((el) => {
    const statKey = el.dataset.stat;
    if (Object.prototype.hasOwnProperty.call(totals, statKey)) {
      el.textContent = formatStatDisplay(statKey, totals[statKey]);
    }
  });
}

// ==========================================
// ICON & GRID RENDERING
// ==========================================

function getDivisionIconPath(unitType) {
  if (!divisionTypes.includes(unitType)) {
    console.warn(`Unknown unit type "${unitType}" not found in divisionTypes.`);
  }
  return `/images/${unitType}Icon.png`;
}

function renderDivisionGrid() {
  regimentBoxes.forEach((box) => {
    const divisionIndex = Number(box.dataset.index);
    const columnIndex = Number(box.dataset.column);
    const unitType = division[columnIndex][divisionIndex];

    let img = box.querySelector("img.regimentIcon");

    if (unitType) {
      if (!img) {
        img = document.createElement("img");
        img.className = "regimentIcon";
        box.appendChild(img);
      }

      const expectedSrc = getDivisionIconPath(unitType);
      if (img.getAttribute("src") !== expectedSrc) {
        img.src = expectedSrc;
      }
      img.alt = unitType;
    } else if (img) {
      img.remove();
    }
  });
}

// ==========================================
// MENU & STATE FUNCTIONS
// ==========================================

function back() {
  closeMenu();
}

function closeMenu() {
  if (!isInformationPanelOpen) {
    informationPanel.classList.remove("hide");
    divisionSelectionMenu.classList.add("hide");

    isInformationPanelOpen = true;
  } else {
    console.log("The information panel is already open.");
  }
}

function openMenu(divisionIndex, columnIndex) {
  if (isInformationPanelOpen) {
    if (divisionIndex === 0) {
      informationPanel.classList.add("hide");
      divisionSelectionMenu.classList.remove("hide");

      isInformationPanelOpen = false;

      menuLogic(divisionIndex, columnIndex);
    } else {
      if (division[columnIndex][divisionIndex - 1] !== null) {
        informationPanel.classList.add("hide");
        divisionSelectionMenu.classList.remove("hide");

        isInformationPanelOpen = false;

        menuLogic(divisionIndex, columnIndex);
      } else {
        console.log("Previous grid square is empty!");
      }
    }
  } else {
    console.log("The division selection menu is already open.");
  }
}

function menuLogic(divisionIndex, columnIndex) {
  console.log(
    "Selected grid square: " + divisionIndex + " in column: " + columnIndex
  );

  const existingUnitType = getColumnType(columnIndex);

  divisionTypeButtons.forEach((button) => {
    const buttonUnitType = button.dataset.unit;

    if (existingUnitType === null || buttonUnitType === existingUnitType) {
      button.classList.remove("disabled");
    } else {
      button.classList.add("disabled");
    }
  });
}

function getLastOccupiedIndex(columnIndex) {
  const col = division[columnIndex];
  for (let i = col.length - 1; i >= 0; i--) {
    if (col[i] !== null) return i;
  }
  return -1;
}

function removeBattalion(divisionIndex, columnIndex) {
  const targetUnit = division[columnIndex][divisionIndex];
  if (!targetUnit) {
    console.log("No battalion in this square to remove.");
    return;
  }

  const lastOccupiedIndex = getLastOccupiedIndex(columnIndex);
  const isFirstBattalion = divisionIndex === 0;
  const isLastBattalionInColumn = divisionIndex === lastOccupiedIndex;

  if (!isLastBattalionInColumn && !isFirstBattalion) {
    console.log(
      "Can only remove the first battalion (when alone) or the last battalion in a column."
    );
    return;
  }

  if (isFirstBattalion && !isLastBattalionInColumn) {
    console.log(
      "Remove lower battalions in this column first before removing the lead battalion."
    );
    return;
  }

  division[columnIndex][divisionIndex] = null;
  console.log(
    "Removed battalion at column " + columnIndex + ", index " + divisionIndex
  );

  renderDivisionGrid();
  updateCursors();
  updateInfoBoxStats();

  if (!isInformationPanelOpen) {
    closeMenu();
  }
}

function updateGrid(selectedUnitType) {
  const existingUnitType = getColumnType(selectedDivisionColumn);

  if (existingUnitType !== null && existingUnitType !== selectedUnitType) {
    console.log("This column already contains a different division type!");
    return;
  }

  division[selectedDivisionColumn][selectedDivisionIndex] = selectedUnitType;

  console.log(division);

  renderDivisionGrid();
  updateCursors();
  updateInfoBoxStats();

  closeMenu();
}

function updateCursors() {
  regimentBoxes.forEach((box) => {
    const divisionIndex = Number(box.dataset.index);
    const columnIndex = Number(box.dataset.column);

    const previousSquareFilled =
      divisionIndex === 0 || division[columnIndex][divisionIndex - 1] !== null;

    const previousColumnFilled =
      columnIndex === 0 || division[columnIndex - 1][0] !== null;

    const canSelectSquare = previousSquareFilled && previousColumnFilled;

    box.classList.toggle("disabled", !canSelectSquare);
  });
}

function getColumnType(columnIndex) {
  return division[columnIndex].find((unit) => unit !== null) || null;
}