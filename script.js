document.addEventListener('DOMContentLoaded', () => {

    // === Requirement 1: Change Button Color on Click ===
    const colorBtn = document.getElementById('colorBtn');
    
    // Array of random pleasing colors to loop through
    const colors = ['#e74c3c', '#9b59b6', '#f1c40f', '#1abc9c', '#e67e22', '#34495e'];
    let colorIndex = 0;

    colorBtn.addEventListener('click', () => {
        colorBtn.style.backgroundColor = colors[colorIndex];
        colorIndex = (colorIndex + 1) % colors.length; // Loop back to the start
    });


    // === Requirement 2: Dynamic Time-based Greeting Alert ===
    const greetBtn = document.getElementById('greetBtn');

    greetBtn.addEventListener('click', () => {
        const currentHour = new Date().getHours();
        let greeting = "";

        if (currentHour < 12) {
            greeting = "Good morning!";
        } else if (currentHour < 18) {
            greeting = "Good afternoon!";
        } else {
            greeting = "Good evening!";
        }

        alert(`${greeting} Welcome to Level 1, Task 2!`);
    });


    // === Requirement 3: Basic Calculator (Addition) ===
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const calcBtn = document.getElementById('calcBtn');
    const calcResult = document.getElementById('calcResult');

    calcBtn.addEventListener('click', () => {
        const value1 = parseFloat(num1Input.value);
        const value2 = parseFloat(num2Input.value);

        // Validation checking to make sure fields aren't empty
        if (isNaN(value1) || !num1Input.value || isNaN(value2) || !num2Input.value) {
            calcResult.textContent = "Please enter two valid numbers.";
            calcResult.style.color = "#e74c3c";
            return;
        }

        const sum = value1 + value2;
        calcResult.textContent = `Total: ${sum}`;
        calcResult.style.color = "#27ae60";
    });
});