
let a = 33; // this variable is a global variable and is assigned outside the function

function myglobal1(){
    (a * 2);
    document.getElementById("global1").innerHTML=(a * 2);
}
//myglobal1(); //This is removed as i do not want it to execute automatically. I want it to only do so at the click of a button. 


function myglobal2() {
    (a * 4);
    document.getElementById("global2").innerHTML= (a * 4);
}
//myglobal2(); //This is removed as i do not want it to execute automatically. I want it to only do so at the click of a button. 

// The two above function are able to access and use the (a) assigned variable 33. 

//-----------------------------------------------------------------------------------------------

//-------------------------------------------------------------------------------------------------


function mylocal1(){

    let b = 44; // this variable is a local variable and is assigned inside the function
    //Note the variable used here is b becasue the 4 functions are here all together. i choose to use (a) here again, mylocal2 function will
    //then have access to the Global variable a above.
    (b * 2);
    document.getElementById("local1").innerHTML=(b * 2);
}
//myglobal1(); //This is removed as i do not want it to execute automatically. I want it to only do so at the click of a button. 


function mylocal2() {
    //(b * 4);

    console.log(b * 4);

    document.getElementById("local2").innerHTML= (b * 4);
}
//myglobal2(); //This is removed as i do not want it to execute automatically. I want it to only do so at the click of a button. 

// The two above function are able to access and use the (a) assigned variable 33. 




  function mycheck(){// dclaration of function

     let Age = document.getElementById("Age").value; //assigning variable to received typed input from the user. 
     

    if (Age >= 18 && Age <= 45) { // verifying if both logic are true.

        membership = "Congratulation !!! <b> You can now register!.<br> Will be assigned active rigorous routine exercises</b> " // display output for the if statment if they are both true. 
    }

    else if (Age > 45 && Age <= 60) { // verifying if both logic are both true after checking the conditions of the if statement.


    membership = "Congratulation !!! <b> You can register!. <br> but will be assigned Non-rigorous routine exercise. </b>  "  // display output for the else if statement if they are both true. 

    }

    else { // verifying the logic if its true after checking the (if) and (else if) statement are each both true and if not executes the else function.

         membership = "Sorry !!! <b> You can not register!</b> " // display output for else condition if it is true.
    }

    document.getElementById("agecheck").innerHTML= membership ; // output the (membership statement) in the assigned html.
 }