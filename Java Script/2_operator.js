console.log("Java Script expretion and operator")

console.log("Arithmatic operator")
let a=10 , b=5;
console.log("addtion", a+b);
console.log("subtraction", a-b);
console.log("multiplication", a*b);
console.log("divition", a/b);
console.log("remainder", a% b);
console.log("Exponentiation", a**b);

// console.log("Assginment operator")

let x=10;
console.log("Assignment", x);
x +=5; // x = x + 5
console.log("Addition assignment (+=):", x);
x -=5; // x = x - 5
console.log("Subtraction assignment (-=):",x);
x *=3; // x = x * 3
console.log("multiplication assignment (*=):", x);
x /=4; // x = x / 4
console.log("divition assignment (/=):", x);
x %=3;
console.log("remainder assignment (%=):", x);
x **=2;
console.log("exponenstiation assignment (**=):", x);

// console.log("comparasion operator")


console.log("equal (==):", 5 == "5");
console.log("strict equal (===):", 5 === "5" );
console.log("Not Equal (!=):", 5 != "5");
console.log("Strict not equal (!==):", 5 !== "5");
console.log("greater then (>):", 10 > "5");
console.log("less then (<):", 10 < 5);
console.log("greater then or equal (>=):", 10 >= 5 );
console.log("less then or equal (<=):", 10 <= 5);


// console.log("Bitwise operator");

console.log("Bitwise And(&):", 5 & 1);
console.log("Bitwise OR (|):", 5 | 1);
console.log("Bitwisw XOR (^):", 5 ^ 1);
console.log("Bltwise NOT (~):", ~4);
console.log("Left shift (<<):", 4 << 3);
console.log("shift right (>>):", 4 << 3);

// console.log("logical operator");

let istrue= true, isFalse = false;
console.log( "logical and (&&):", istrue && isFalse);
console.log("Logical OR (||):", istrue || isFalse);
console.log("logical not (!):", !istrue); 


// 6. BigInt operator

let bigA = 100n, bigB = 50n;
console.log("BigInt addition (+):", bigA + bigB );
console.log("BigInt subtraction (-):", bigA - bigB);
console.log("BigInt multiplication (*):", bigA * bigB);
console.log("BigInt divition (/):", bigA / bigB);
console.log("BigInt remainder (%):", bigA % bigB);

// 7.string operator
let str1 = "Hello ", str2 = "world"
console.log("string concatination :", str1 + " " + str2);

// 8. Trenary operator
let age = "18"
console.log("Trenaty operator:", age >= 18 ? "adult" : "Minor")

// 9. Relationaloperator
let arr=[1,2,3]
console.log("in operator:", "length" in arr);
console.log("instanceof operator:", arr instanceof Array);








 