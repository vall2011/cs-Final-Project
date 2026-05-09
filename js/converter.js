
// Function to populate dropdown options using loops
function populateDropdown(dropdownId, options) {
    const dropdown = document.getElementById(dropdownId);
    dropdown.innerHTML = ''; // Clear existing options

    for (let i = 0; i < options.length; i++) {
        const option = document.createElement('option');
        option.value = options[i].value;
        option.textContent = options[i].label;
        dropdown.appendChild(option);
    }
}

// Define unit options as arrays
const volumeUnits = [
    { value: 'teaspoon', label: 'Teaspoon' },
    { value: 'tablespoon', label: 'Tablespoon' },
    { value: 'cup', label: 'Cup' },
    { value: 'fluid_ounce', label: 'Fluid Ounce' },
    { value: 'milliliter', label: 'Milliliter' },
    { value: 'liter', label: 'Liter' },
    { value: 'pint', label: 'Pint' },
    { value: 'quart', label: 'Quart' },
    { value: 'gallon', label: 'Gallon' }
];

const weightUnits = [
    { value: 'gram', label: 'Gram' },
    { value: 'kilogram', label: 'Kilogram' },
    { value: 'ounce', label: 'Ounce' },
    { value: 'pound', label: 'Pound' }
];

const tempUnits = [
    { value: 'celsius', label: 'Celsius' },
    { value: 'fahrenheit', label: 'Fahrenheit' }
];

// Function to create event listeners using loops
function setupEventListeners() {
    const converters = [
        { type: 'volume', buttonId: 'volumeConvertButton', amountId: 'volumeAmount', fromId: 'volumeFromUnit', toId: 'volumeToUnit', resultId: 'result' },
        { type: 'weight', buttonId: 'weightConvertButton', amountId: 'weightAmount', fromId: 'weightFromUnit', toId: 'weightToUnit', resultId: 'weightResult' },
        { type: 'temp', buttonId: 'tempConvertButton', amountId: 'tempAmount', fromId: 'tempFromUnit', toId: 'tempToUnit', resultId: 'tempResult' }
    ];

    // Loop through each converter to set up event listeners
    for (let i = 0; i < converters.length; i++) {
        const converter = converters[i];
        document.getElementById(converter.buttonId).addEventListener('click', function() {
            performConversion(converter);
        });
    }

    // Loop to set up save buttons
    const buttonTypes = ['save'];
    for (let i = 0; i < buttonTypes.length; i++) {
        const action = buttonTypes[i];
        const converterTypes = ['Volume', 'Weight', 'Temp'];

        for (let j = 0; j < converterTypes.length; j++) {
            const type = converterTypes[j];
            const buttonId = action + type + 'Button';
            const eventHandler = action === 'save' ? handleSave : handleDownload;

            document.getElementById(buttonId).addEventListener('click', function() {
                eventHandler(type.toLowerCase());
            });
        }
    }
}

// Unified conversion function
function performConversion(converter) {
    const value = parseFloat(document.getElementById(converter.amountId).value);
    const fromUnit = document.getElementById(converter.fromId).value;
    const toUnit = document.getElementById(converter.toId).value;
    const resultDiv = document.getElementById(converter.resultId);

    if (isNaN(value)) {
        resultDiv.textContent = "Please enter a number.";
        return;
    }

    let result;
    let conversionText;

    if (converter.type === 'volume') {
        const factors = {
            teaspoon: 4.92892, tablespoon: 14.7868, cup: 236.588,
            fluid_ounce: 29.5735, milliliter: 1, liter: 1000,
            pint: 473.176, quart: 946.353, gallon: 3785.41
        };
        const valueInML = value * factors[fromUnit];
        result = valueInML / factors[toUnit];
        conversionText = `${value} ${fromUnit} = ${result.toFixed(2)} ${toUnit}`;
    } else if (converter.type === 'weight') {
        const factors = { gram: 1, kilogram: 1000, ounce: 28.3495, pound: 453.592 };
        const valueInGrams = value * factors[fromUnit];
        result = valueInGrams / factors[toUnit];
        conversionText = `${value} ${fromUnit} = ${result.toFixed(2)} ${toUnit}`;
    } else if (converter.type === 'temp') {
        if (fromUnit === toUnit) {
            result = value;
        } else if (fromUnit === "celsius" && toUnit === "fahrenheit") {
            result = (value * 9 / 5) + 32;
        } else if (fromUnit === "fahrenheit" && toUnit === "celsius") {
            result = (value - 32) * 5 / 9;
        }
        conversionText = `${value}° ${fromUnit} = ${result.toFixed(2)}° ${toUnit}`;
    }

    const timestamp = new Date().toLocaleString();
    const conversionsArray = converter.type === 'volume' ? volumeConversions :
                           converter.type === 'weight' ? weightConversions : tempConversions;

    conversionsArray.push(`[${timestamp}] ${conversionText}`);
    resultDiv.textContent = conversionText;
}

// Unified save handler
function handleSave(type) {
    const conversionsArray = type === 'volume' ? volumeConversions :
                           type === 'weight' ? weightConversions : tempConversions;

    if (conversionsArray.length > 0) {
        alert(`✓ ${conversionsArray.length} conversion(s) saved! Click "Download File" to download.`);
    } else {
        alert("Please perform a conversion first before saving.");
    }
}

// Unified download handler
function handleDownload() {
    const allConversions = [...volumeConversions, ...weightConversions, ...tempConversions];

    if (allConversions.length > 0) {
        const fileContent = `All Conversion History\n${"=".repeat(50)}\n\n${allConversions.join("\n")}`;
        downloadFile(fileContent, `all_conversions.txt`);
    } else {
        alert("No conversions to download. Please save conversions first.");
    }
}

// Function to download a file
function downloadFile(content, filename) {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Store conversions in arrays
let volumeConversions = [];
let weightConversions = [];
let tempConversions = [];

// Additional features using loops
function addClearAllButton() {
    // Create a clear all button
    const clearButton = document.createElement('button');
    clearButton.textContent = 'Clear All Conversions';
    clearButton.id = 'clearAllButton';
    clearButton.style.cssText = 'margin: 20px auto; display: block; padding: 10px 20px; background: #ff6b6b; color: white; border: none; border-radius: 5px; cursor: pointer;';

    // Add it after the temperature converter
    const tempSection = document.querySelector('.temperatureConverter');
    tempSection.appendChild(clearButton);

    clearButton.addEventListener('click', function() {
        // Clear all conversion arrays
        volumeConversions = [];
        weightConversions = [];
        tempConversions = [];

        // Clear all result displays
        const resultElements = ['result', 'weightResult', 'tempResult'];
        for (let i = 0; i < resultElements.length; i++) {
            document.getElementById(resultElements[i]).textContent = '';
        }

        // Clear all input fields
        const inputElements = ['volumeAmount', 'weightAmount', 'tempAmount'];
        for (let i = 0; i < inputElements.length; i++) {
            document.getElementById(inputElements[i]).value = '';
        }

        alert('All conversions cleared!');
    });
}

function addDownloadAllButton() {
    // Create a download all button
    const downloadButton = document.createElement('button');
    downloadButton.textContent = 'Download All Conversions';
    downloadButton.id = 'downloadAllButton';
    downloadButton.style.cssText = 'margin: 20px auto; display: block; padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer;';

    // Add it after the temperature converter
    const tempSection = document.querySelector('.temperatureConverter');
    tempSection.appendChild(downloadButton);

    downloadButton.addEventListener('click', function() {
        handleDownload();
    });
}


function addConversionHistoryDisplay() {
    // Create a history section
    const historySection = document.createElement('section');
    historySection.className = 'converter-card';
    historySection.innerHTML = `
        <h3>Recent Conversions</h3>
        <div id="conversionHistory" style="max-height: 200px; overflow-y: auto; background: #f9f9f9; padding: 10px; border-radius: 5px;"></div>
        <button id="refreshHistoryButton" style="margin-top: 10px;">Refresh History</button>
    `;

    // Add it after the temperature converter
    const tempSection = document.querySelector('.temperatureConverter');
    tempSection.parentNode.insertBefore(historySection, tempSection.nextSibling);

    // Function to update history display
    function updateHistoryDisplay() {
        const historyDiv = document.getElementById('conversionHistory');
        const allConversions = [...volumeConversions, ...weightConversions, ...tempConversions];

        if (allConversions.length === 0) {
            historyDiv.innerHTML = '<p style="color: #666; font-style: italic;">No conversions yet. Start converting!</p>';
            return;
        }

        // Show last 10 conversions
        const recentConversions = allConversions.slice(-10);
        historyDiv.innerHTML = recentConversions.map(conv => `<div style="margin: 5px 0; padding: 5px; background: white; border-radius: 3px;">${conv}</div>`).join('');
    }

    // Update history when conversions happen
    const originalPerformConversion = performConversion;
    performConversion = function(converter) {
        originalPerformConversion(converter);
        updateHistoryDisplay();
    };

    // Refresh button
    document.getElementById('refreshHistoryButton').addEventListener('click', updateHistoryDisplay);

    // Initial display
    updateHistoryDisplay();
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    populateDropdown('volumeFromUnit', volumeUnits);
    populateDropdown('volumeToUnit', volumeUnits);
    populateDropdown('weightFromUnit', weightUnits);
    populateDropdown('weightToUnit', weightUnits);
    populateDropdown('tempFromUnit', tempUnits);
    populateDropdown('tempToUnit', tempUnits);

    setupEventListeners();
    addClearAllButton();
    addDownloadAllButton();
    addConversionHistoryDisplay();
});

