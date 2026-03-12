console.log("well come to funcations in javascript");

function takeaphoto(name, age) {
  console.log(`My name is ${name}, and my age is ${age || "not entered"}`);
  console.log(`Thank you for answering.`);
  console.log(`Take a photo now!`);

  currentTotalAge = currentTotalAge + age;

  let aged = age;

  console.log(
    age >= 18
      ? "Take a licence"
      : `Wait for ${18 - age} years, then you will get the driving licence.`
  );

  console.log(`Current total age: ${currentTotalAge}`);
  console.log(`The total age is: ${currentTotalAge}`);
}

let sai, vamsi, ravi;
let currentTotalAge = 0;
console.log(takeaphoto);

sai = +prompt("what is sai age now ?");
takeaphoto("sai", sai);

vamsi = +prompt("what is vamsi age now ?");
takeaphoto("vamsi", vamsi);

ravi = +prompt("what is ravi age now ?");
takeaphoto("ravi", ravi);
