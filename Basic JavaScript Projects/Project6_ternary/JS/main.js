
function myAge(){ // function declaration
    var Age, can_register; //two variable are created one to store age and the other to store output

    Age=document.getElementById("Age").value; //age variablke receives the input value here from the user and stores it. 
    can_register =(Age >= 18)? "You can register" : "You can not regsiter"; // can_register variable is assigned the var value inputted in Age executes the function
    document.getElementById("register").innerHTML=can_register + " to drive."; //displayss the result of the function in the html document.
}


function myclub(Name, year_of_registration, plan, location) { // this is the constructor of any new registered member with objectr and behaviour.
    this.myclub_Name  =Name; //name of the registrant
    this.myclub_year_of_registration  =year_of_registration;// year of registration
    this.myclub_paln   =plan; //membership plan
    this.myclub_location =location; // location of regsitered member
} 

let osita=new myclub("Osita",2025,"Diamond","Nigeria"); // this is a new registrant (class) created and assign values to the constructor
let george=new myclub("George",2003,"Heavenly","Nigeria"); // this is a new registrant (class) created and assign values to the constructor
let john=new myclub("John",2026,"Silver","Ireland"); // this is a new registrant (class) created and assign values to the constructor

function myNewRegistrant(){ //this is a function
document.getElementById("clubmember").innerHTML="The named member " + osita.myclub_Name + " is a full member of the club "+ "and has the "+osita.myclub_paln + " membership.";
}

function myNested() { //outer function

        function inner_Nested(){ //inner function
            
    let ax="I am Nested"
    
    document.getElementById("nested").innerHTML= ax;
        }
        inner_Nested();

}

//myNested(); this is removed so that the code will execute automatically but will wait this the button is clicked. 