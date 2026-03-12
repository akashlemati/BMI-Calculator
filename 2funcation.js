console.log("well come");
let UserName = prompt("enter your name");
let password = prompt("enter the correct password");
console.log(`"my slef ${UserName},this is password${password}"`);

isvaliduser();
function isvaliduser() {
  if (UserName == "akash" || password == "12348")
    console.log("Valid user name ");
  else console.log(`invalid user name`);
}
