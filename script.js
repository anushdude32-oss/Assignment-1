document.addEventListener("DOMContentLoaded", () => {

    // ========== TASK 1: SELECT & READ ==========
    // a) Select #main-heading and log text
    const mainHeading = document.getElementById("main-heading");
    console.log(mainHeading.textContent);

    // b) Select #sub-text and log text
    const subText = document.getElementById("sub-text");
    console.log(subText.textContent);

    // c) Select all <li> inside #color-list and log count
    const colorListItems = document.querySelectorAll("#color-list li");
    console.log("Number of li elements:", colorListItems.length);


    // ========== TASK 2: CHANGE TEXT ==========
    // a) Change #message text
    const message = document.getElementById("message");
    message.textContent = "Hello from JavaScript!";

    // b) Change #info text
    const info = document.getElementById("info");
    info.textContent = "This information has been updated.";


    // ========== TASK 3: CHANGE COLORS & STYLES ==========
    // a) Change #color-box text color to blue
    const colorBox = document.getElementById("color-box");
    colorBox.style.color = "blue";

    // b) Change #highlight background to yellow
    const highlight = document.getElementById("highlight");
    highlight.style.backgroundColor = "yellow";

    // c) Change #text-size font size to 24px and color to red
    const textSize = document.getElementById("text-size");
    textSize.style.fontSize = "24px";
    textSize.style.color = "red";

});