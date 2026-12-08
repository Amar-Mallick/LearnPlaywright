let sname = ["Chiku", "Dipu", "Sony", "Alok"];
console.log(sname.sort());//[ 'Alok', 'Chiku', 'Dipu', 'Sony' ]

//arr.sort() mutates the array in place and sorts elements as strings by default unless you pass a (a, b) => ... compare function.
let xUser = [20, 2, 10, 1];
console.log(xUser.sort());//[ 1, 10, 2, 20 ] 
