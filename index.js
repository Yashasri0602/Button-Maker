let bgColorInput = document.getElementById("bgColorInput");
let fontColorInput = document.getElementById("fontColorInput");
let fontSizeInput = document.getElementById("fontSizeInput");
let fontWeightInput = document.getElementById("fontWeightInput");
let paddingInput = document.getElementById("paddingInput");
let borderRadiusInput = document.getElementById("borderRadiusInput");
let customButton = document.getElementById("customButton");

function onApplyProperties() {
    customButton.style.backgroundColor = bgColorInput.value;
    customButton.style.color = fontColorInput.value;
    customButton.style.fontSize = parseInt(fontSizeInput.value) + "px";
    customButton.style.fontWeight = fontWeightInput.value;
    customButton.style.padding = parseInt(paddingInput.value) + "px";
    customButton.style.borderRadius = parseInt(borderRadiusInput.value) + "px";
}