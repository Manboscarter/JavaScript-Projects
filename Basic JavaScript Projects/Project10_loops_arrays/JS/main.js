function myWhileL() { // function that runs a while loop
    let digit=""; // variable that will hold the numbers from 1 to 10. This initially starts from 0

    let x=1; // variable that will be used to count from 1 to 10
    
    while(x<11){ // while loop that runs as long as x is less than 11
        digit+="<br>"+x; // add line break and x to digit
        x++;// add 1 to x each time the loop runs
    }

    document.getElementById("while_loop").innerHTML=digit;// display the numbers from 1 to 10 in the HTML element with the id "while_loop"
}
// eg let digit="0"
//let digit="1"
//let digit="2"
//let digit="3"
//let digit="4" and so on

function myLengthP() { // function that counts the length of a string
    let ab ="The brave outlasts the weak"; // variable that holds the string to be counted
    let length=ab.length; // variable that holds the length of the string
    document.getElementById("length_property").innerHTML=length; // display the length in the HTML element with the id "length_property"
}



//-------------------------------------------------------------------------------------------------------------------------------------------------
//-------------------------------------------------------------------------------------------------------------------------------------------------
//FOR LOOP



function myForL() { // function that runs a for loop
   let  continent=["Africa","Asia","Europe","North America","South America","Australia","Antarctica"]; // array that holds the names of the continents
        let content=""; // variable that will hold the values of the continent array
       let v;// variable that will be used to count through the continent array

    for(v=0; v < continent.length; v++){ // for loop that runs as long as v is less than the length of the continent array
        content+=continent[v]+"<br>"; // add the value of continent[v] and a line break to content
    }
    document.getElementById("for_loop").innerHTML=content; // display the values in the HTML element with the id "for_loop"
}

// let v; is the variable that will be used to count through the continent array. It starts at 0 and runs as long as v is less than the length of the continent array. Each time the loop runs, v is incremented by 1. The value of continent[v] is added to content along with a line break. Finally, the values in content are displayed in the HTML element with the id "for_loop".
//this counts from the position /index of the array. The first position is 0, the second position is 1, and so on. The last position is the length of the array minus 1. In this case, the length of the continent array is 7, so the last position is 6. The for loop runs as long as v is less than 7, which means it will run 7 times. Each time the loop runs, v is incremented by 1, which means it will run from 0 to 6. The value of continent[v] is added to content along with a line break. Finally, the values in content are displayed in the HTML element with the id "for_loop".
//0=Africa
//1=Asia
//2=Europe
//3=North America
//4=South America
//5=Australia
//6=Antarctica


function myArray() { // function that displays the value of an array
    let animal=[]; // array that holds the names of the animals
    animal[0]="Dog"; // add "Dog" to the first position of the animal array
    animal[1]="Cat"; // add "Cat" to the second position of the animal array
    animal[2]="Bird"; // add "Bird" to the third position of the animal array
    document.getElementById("array").innerHTML="My favorite animal is a "+animal[0]+"."; // display the value of the second position of the animal array in the HTML element with the id "array"
}

function myConstK() { // function that displays the value of a constant
    const animal={type:"Dog", breed:"Labrador", color:"Black"}; // constant that holds the type, breed, and color of the animal
    animal.type="lion"; // change the value of the type property of the animal constant
    document.getElementById("const_keyword").innerHTML="My favorite animal is a "+animal.type+"."; // display the value of the type property of the animal constant in the HTML element with the id "const_keyword"
}


function myConstK2() { // function that displays the value of a constant
    const animal={type:"Dog", breed:"Labrador", color:"Black"}; // constant that holds the type, breed, and color of the animal


  animal=animal2;// a constant cannot be reassigned to a new value, so this line will throw an error. The correct way to change the value of a property of a constant is to use the dot notation or bracket notation to access the property and then assign a new value to it. For example, animal.type="lion"; would change the value of the type property of the animal constant to "lion".
  //also do not use const animal as the whole code in the webpage html will not execute.

    document.getElementById("const_keyword2").innerHTML="My favorite animal is a "+animal2.type+"."; // display the value of the type property of the second animal constant in the HTML element with the id "const_keyword2"
}



function myLetK() { // function that displays the value of a let variable
    var j=44; // variable that holds the value of 44
    document.getElementById("let_keyword").innerHTML="My Age is "+j+"."; // display the value of the j variable in the HTML element with the id "let_keyword"

    {
        let j=22; // variable that holds the value of 22
       document.getElementById("let_keyword2").innerHTML="My Age is "+j+"."; // display the value of the j variable in the HTML element with the id "let_keyword"   
    }


    document.getElementById("let_keyword3").innerHTML="My Age is "+j+"."; // display the value of the j variable in the HTML element with the id "let_keyword"

}



function myLetK2() { // function that displays the value of a let variable
    var u=44; // variable that holds the value of 44
    document.getElementById("let_keyword4").innerHTML="My Age is "+u+"."; // display the value of the u variable in the HTML element with the id "let_keyword"

    {
       var u=22; // variable that holds the value of 22
       document.getElementById("let_keyword5").innerHTML="My Age is "+u+"."; // display the value of the u variable in the HTML element with the id "let_keyword"   
    }


    document.getElementById("let_keyword6").innerHTML="My Age is "+u+"."; // display the value of the u variable in the HTML element with the id "let_keyword"

}

function myObjectA() { // function that displays the value of an object
    let animal={type:"Dog", breed:"Labrador", color:"Black"}; // object that holds the type, breed, and color of the animal
    document.getElementById("object_assignment").innerHTML= "The " + animal.type+ "'s "+" " + animal.breed + " that I have at home is " + animal.color + "."; // display the value of the type, breed, and color properties of the animal object in the HTML element with the id "object_assignment"
}