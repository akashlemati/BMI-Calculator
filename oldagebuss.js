console.log("Welcome To Old Age Free Bus");

// Corrected IDs to match HTML
const seatAvailable = document.getElementById("seatAvailable");
const ageAbove60 = document.getElementById("ageAbove50");
const hasAadhar = document.getElementById("hasAadhar");
const checkbutton = document.getElementById("checkStatus");
const ispassengerstatus = document.getElementById("status");

checkbutton.addEventListener("click", function () {
  // Use .checked to get the boolean value of checkboxes
  let isseatAvailable = seatAvailable.checked;
  let isAgeAbove60 = ageAbove60.checked;
  let isAadhaarAvailable = hasAadhar.checked;

  console.log(isseatAvailable, isAgeAbove60, isAadhaarAvailable);

  let feedback = "";

  if (isseatAvailable) {
    feedback += "Seat is available. ";
    if (isAgeAbove60) {
      feedback += "Age is 60 or above. ";
      if (isAadhaarAvailable) {
        feedback +=
          "Aadhaar card is available. You are eligible for the free bus ride!";
        alert("you are get in the bus take you seat please");
      } else {
        feedback += ", but Aadhaar card is not available.";
      }
    } else {
      feedback += ",but Age is above 60.";
    }
  } else {
    feedback += ", but Seat is not available.";
  }

  ispassengerstatus.textContent = feedback;
});
