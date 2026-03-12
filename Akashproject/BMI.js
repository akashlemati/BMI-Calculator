function calculateBMI() {
  const name = document.getElementById("username").value;
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value);
  const result = document.getElementById("result");

  if (!name || !weight || !height) {
    result.innerHTML = "Please fill in all fields.";
    result.className = "result";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = weight / heightInMeters ** 2;

  let message = `Hi ${name}, your BMI is ${bmi.toFixed(2)}. `;

  if (bmi > 19 && bmi <= 25) {
    message += "You have a normal BMI.";
    result.className = "result normal";
  } else if (bmi > 25 && bmi <= 35) {
    message += "You have a high BMI.";
    result.className = "result high";
  } else if (bmi < 19) {
    message += "You have a low BMI.";
    result.className = "result low";
  } else {
    message += "You are obese.";
    result.className = "result obese";
  }

  result.innerHTML = message;
}
