let name = "akash"
let days = 27;
let jobrole = "Dev"



if (jobrole == "Dev") {

    let fixed = 60000;
    let avg = (fixed / 30) * days;
    console.log(avg);

    if (days >= 30) {
        console.log("fixed:", fixed);
    }
    else if (days >= 25) {
        console.log("compeny hold three days salaty:", avg);
    }
    else if (days >= 20) {
        console.log(avg)
    }
    else {
        console.log("you shoud leave this job")
    }

}
else if (jobrole == "web") {

    let fixed = 50000;
    let avg = (fixed / 30) * days;
    console.log(avg);

    if (days >= 30) {
        console.log(fixed);
    }
    else if (days >= 25) {
        console.log(avg);
    }
    else if (days >= 20) {
        console.log(avg)
    }
    else {
        console.log("No salary")
    }
}

