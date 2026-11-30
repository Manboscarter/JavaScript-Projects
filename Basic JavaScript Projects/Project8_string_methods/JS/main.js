function myConcat(){ // this declares the function
let a= "Nigeria is "; // this assigns the variable
let b= "located in Africa and "  // this assigns the variable
let c="the largest populus country " // this assigns the variable
let d="in the continent and " // this assigns the variable
let e="consists of about 225 million people. " // this assigns the variable

document.getElementById("concat").innerHTML= a.concat(b+c+d+e); //This displays the output of the executed function.

}

function mySlice(){ // this declares the function
let movie ="I think that the movie Sound Of Music will be showing soon in the new theatre opened recently."; // this assigns the variable.
let movie_name= movie.slice(23,37); //this executes the variable and slices only the part to be displayed in the output html.
document.getElementById("slice").innerHTML= "<strong><em>" + movie_name + "</em></strong>"; //This displays the output of the executed function.
}


function myUpper() { // this declares the function
    let upper="John smith"; // this assigns the variable
    let upper_case= upper.toUpperCase();// this executes the function and converst to uppercase
    document.getElementById("upper").innerHTML=upper_case; //This displays the output of the executed function.
}

function myLower() { // this declares the function
    let lower="JOHN SMITH"; //this assigns the variable
    let lower_case= lower.toLowerCase(); // this assigns and executes the function and changes to lower case. 
    document.getElementById("lower").innerHTML=lower_case; //This displays the output of the executed function.
}


function myLocate(){// this declares the function.

    let sentence='Please locate where the word "programming" occurs in the sentence.'; // this assigns the string variable. 
    let search= sentence.search(/programming/); //This locates the location position of the word programming. can also be written as "programming") or(/programming).
    document.getElementById("search_").innerHTML=search; //This displays the output of the executed function.
}

function myString() { // this declares the function
    let number_=23; //this assigns the variable
    let string_= number_.toString();  // this assigns and executes the function
    document.getElementById("string").innerHTML=string_; //This displays the output of the executed function.
}



function myPrecision() { // this declares the function

    let xb=12.98765432; //this assigns the variable

    let precisionx = xb.toPrecision(4);  // this assigns and executes the function in to 4 places and also makes the last 4th number close to a whole number if the number in front is >5 e.g 12.99.
    //you count from the first digit nad round it off.

    document.getElementById("precision").innerHTML= precisionx; //This displays the output of the executed function.
}




function myFixed() { // this declares the function
    let bc =12.98765432; //this assigns the variable

    let de= bc.toFixed(4); // this assigns and executes the function. 
    //you start counting  after the decimal point. and also round off to the nearest whole number. 

    document.getElementById("fixed").innerHTML= de; //This displays the output of the executed function.
}

function myVom(){ // this declares the function

let xyzd = "Obi"; //this assigns the variable

let w = xyzd.valueOf();// this assigns and executes the function. 

document.getElementById("voM").innerHTML=w; //This displays the output of the executed function.

}
