console.log("wellcome local scope");
let UserName = "akash";
let password = "12345";
// {
//   let a = 5;
//   let b = 6;
// }
// console.log(a + b);    // its makes a error due to decelaration at out of the local scope

// {
//   var a = 5;
//   var b = 6;
// }
// console.log(a+b);      // its will get run correct

{
  var a = 5; // this is a funaction varibale
  var b = 6;
}
console.log(a + b);

isvaliduser();
function isvaliduser() {
  if (UserName == "akash" || password == "12348") {
    console.log("Valid user name ");
    var dddd = false;
    var allowfullaccess = true;
  }

  console.log(dddd);
  console.log("allowfullaccess :", allowfullaccess);
}
