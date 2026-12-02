let a = 5;
let b = 7;
let operator = "+";
let result;

switch (operator) {
    case "+":
        result = a + b;
        break;
    case "-":
        result = a - b;
        break;
    case "*":
        result = a * b;
        break;
    case "/":
        result = a / b;
        break;
    default:
        console.log("Invalid operator");
}
console.log(result);//12
