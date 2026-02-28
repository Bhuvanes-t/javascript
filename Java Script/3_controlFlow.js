console.log("javascript control flow statement ==")

// 1.JS if statement

let age = 20;
if (age >= 18 ){
    console.log("if statement: you are  an adult.");
}


// 2. JS if... else statement

let isRaining = false;
if (isRaining){
    console.log("if...else: Take an umbrella");

}else{
    console.log("if...else: enjoy the leave");
}

// 3. JS if...else if Statement

let score = 72;
if (score >= 90){
    console.log("if..else if statement: Gread A");
}
else if (score >= 80){
    console.log("if..else statement: Gread B");
}
else if (score >= 70){
    console.log("if..else if statement: Gread C");
}
else {
    console.log("if..else if statement: fail")
}

// 4.JS nested if Statement
let age2 = 10;
let hasID =false;
if (age2 >= 18) {
    if (hasID) {
        console.log("Nested if statement: You can enter in club");
    }
    else  {
        console.log("Nested if statement: Pleace show your Id");
    }
}
else {
    console.log("Nested if statement: You are too young to enter");
    
}

// 5. JS switch Statement
// The `switch` statement allows you to execute different code blocks based on different values of a variable.

let day = 6;
switch (day) {
    case 1:
        console.log("switch statement: Monday");
        break;

    case 2:
        console.log("switch statement: Tuesday");
        break;
    case 3:
        console.log("switch statement: Wednesday");
        break;
    case 4:
        console.log("switch statement: Thursday");
        break;
    case 5:
        console.log("switch statement: Friday");
        break;
    case 6:
        console.log("switch statement: Saturday");
        break;
    case 7:
        console.log("switch statement: Monday");
        break;

    default:
        console.log("switch statement: Invalid day");

    }
