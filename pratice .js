function pyramidPattern(n) {
  for (let i = 1; i <= n; i++) {
    let spaces = " ".repeat(n-i);   // spaces before stars
    let stars = "*".repeat(2 * i -1); // stars formula
    console.log(spaces + stars);
  }
}

pyramidPattern(5);

function pyrmid(n){
    for (let k=1;k<=n;k++){    
        let hello="*".repeat(2 * k -1)
        console.log(hello)
    }
}
pyrmid(6)

function invertedPyramid(n) {            //i-- is deference
  for (let i = n; i >= 1; i--) {
    let spaces = " ".repeat(n - i);
    let stars = "*".repeat(2 * i - 1);
    console.log(spaces + stars);
  }
}

invertedPyramid(5);

function pyrmid(n){
    for (let k=1;k<=n;k++){ 
        let hii = " ".repeat(n - k)                           
        let hello="*".repeat(k)
        console.log(hii+hello)
    }
}
pyrmid(6)

