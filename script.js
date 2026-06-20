const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function () {

    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if (height === "" || weight === "") {
        alert("Please enter both height and weight.");
        return;
    }

    height = height / 100; // Convert cm to meters

    let bmi = weight / (height * height);

    bmi = bmi.toFixed(2);

    document.getElementById("bmiValue").textContent = bmi;

    let status = "";

    if (bmi < 18.5) {
        status = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        status = "Normal Weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        status = "Overweight";
    } else {
        status = "Obese";
    }

    document.getElementById("status").textContent = status;

});