let arr = [12, 2, 1, 11, 5];
//Asscending Order Sort using Arrow Function.....
arr.sort((a, b) => a - b);
console.log(arr);//Asscending Order [ 1, 2, 5, 11, 12 ]
//Decending Order Sort using Arrow Function.....
arr.sort((a, b) => b - a);
console.log(arr);//Decending Order [ 12, 11, 5, 2, 1 ]
