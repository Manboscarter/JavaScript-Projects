
function myValidateForm(){// declares a function

let x = document.forms["form_4"]["f_name"].value; //ensures that the input and submission is from form_4
let y = document.forms["form_4"]["l_name"].value;

if (x == "" || y=="") {// declares what the execute when the submit button is clicked from the form section if the form input is empty
    // the above states to execute if x is equal to empty value (or no input)  or y is equal to empty value (or no input) then execute.

    alert("Name must be filled out"); //alert information to display
    return false; // dont execute if the form is filled. 
}

}