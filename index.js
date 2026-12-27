let num1 = document.getElementById("num1");
let num2 = document.getElementById("num2");
let result = document.getElementById("result");
let add = document.getElementById("add");
let sub = document.getElementById("sub");
let mul = document.getElementById("mul");
let div = document.getElementById("div");

const calculate = (operation) => {
  let n1 = parseFloat(num1.value);
  let n2 = parseFloat(num2.value);

  let output;

  if (operation === "add") {
    output = n1 + n2;
  } else if (operation === "sub") {
    output = n1 - n2;
  } else if (operation === "mul") {
    output = n1 * n2;
  } else if (operation === "div") {
    output = n1 / n2;
  }

  result.textContent = output;

};

add.addEventListener("click", () => {
  calculate("add")
});
sub.addEventListener("click", () => {
  calculate("sub")
});
mul.addEventListener("click",() => {
    calculate("mul")
});
div.addEventListener("click",() => {
    calculate("div")
});

// mul.addEventListener("click", () => {
//   let userInput1 = num1.value;
//   let userInput2 = num2.value;
//   let output = parseFloat(userInput1) * parseFloat(userInput2);
//   result.textContent = output;
// });

// div.addEventListener("click", () => {
//   let userInput1 = num1.value;
//   let userInput2 = num2.value;
//   let output = parseFloat(userInput1) / parseFloat(userInput2);
//   result.textContent = output;
// });
