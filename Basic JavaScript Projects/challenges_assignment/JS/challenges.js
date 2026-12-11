

function myEmpty()  {
    let fname=document.forms["myform"]["fname"].value;
    let lname=document.forms["myform"]["lname"].value;
    let pnumb=document.forms["myform"]["pnumb"].value;

    if(fname=="" ||lname=="" ||pnumb=="") {
        alert("Name and phone no must be filled out");
        return false;
    }
    return true;
}