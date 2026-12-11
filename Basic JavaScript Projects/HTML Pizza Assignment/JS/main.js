
function getReceipt() { // declares a function.

var text1="<h3> You Ordered:</h3>"; // assigns a variable to text1.

var runningTotal=0; // run total cost starting from 0.

var sizeTotal=0;  // count total item starting from 0.

var sizeArray=document.getElementsByClassName("size"); // assigns pizza sizes collection to the variable sizeArray.


for (var i=0; i < sizeArray.length; i++) {  // assigns 0 to a varriable counter i, for i which starts counting from 0
    // check if i who is now 0 is < the selected pizza size array which consist of pizza with all sizes.  
    //then add + 1 to the counter
    //function declaration

    if (sizeArray[i].checked) {   // sub program
        var selectedSize=sizeArray[i].value; //assigns  pizza selected size 
        text1=text1+selectedSize+"<br>";// display the text You ordered: selected pizza size type
    }
}

if (selectedSize==="Personal Pizza") { //if User selected pizza size is equal to Personal pizza but in data type and value then
    sizeTotal=6;                       // asissgn the value total cost of 6 to it. 
}

else if(selectedSize=== "Small Pizza") { // otherswise execute this
    sizeTotal=8;
}

else if (selectedSize==="Medium Pizza"){  // otherswise execute this
    sizeTotal=10;
}

else if (selectedSize==="Large Pizza"){  // otherswise execute this
    sizeTotal=14;
}

else if (selectedSize==="Extra Large Pizza"){  // otherswise execute this
    sizeTotal=16;
}

runningTotal=sizeTotal;// assigns the running total which start counting cost at 0 the cost of the then selected value assigned to each pizza size.
console.log(selectedSize+"=$"+sizeTotal+".00"); //display then pizza size type name and the cost assign to the pizza type size in dollar currency.
console.log("size text1: "+text1);
console.log("subtotal: $"+ runningTotal +".00");
getTopping(runningTotal,text1);

};


function getTopping(runningTotal,text1){  // declares a function


    var toppingTotal=0; //assigns 0 to variable 
    var selectedTopping=[];// assigns empty value to the variable

    var toppingArray=document.getElementsByClassName("toppings"); //gets and assigns selected input value from the className toppimngs to the var toppingArray


    for (var j=0; j< toppingArray.length; j++) {  // assigns 0 to a varriable counter j, for j which starts counting from 0
    // check if j who is now 0 is < the selected pizza  topping array which consist of all pizza array from vegetable and meat.  
    //then add + 1 to the counter
    //function declaration
        if (toppingArray[j].checked) {
            selectedTopping.push(toppingArray[j].value);
            console.log("selected topping item: ("+toppingArray[j].value+")")
            text1=text1+toppingArray[j].value+"<br>";
        }
    }
var toppingCount =selectedTopping.length;
if (toppingCount > 1) {
    toppingTotal =(toppingCount -1);
}

else {
    toppingTotal= 0;
}

runningTotal = (runningTotal + toppingTotal);
console.log ("total selected topping items: " + toppingCount);
console.log(toppingCount+" topping -1 free topping = " + "$"+ toppingTotal+".00");
console.log("topping text1: "+ text1);
console.log("Purchase Total: "+"$"+ runningTotal+".00");

document.getElementById("showText").innerHTML=text1;
document.getElementById("totalPrice").innerHTML="<h3>Total: <strong>$"+ runningTotal +".00"+ "</strong></h3>"

};



