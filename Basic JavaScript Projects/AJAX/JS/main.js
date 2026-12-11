

function myFunction() {  

const Ajax = new XMLHttpRequest();

Ajax.open("GET", "content.html");

Ajax.onreadystatechange= function(){

    if(Ajax.readyState ==4 && Ajax.status==200)
    {
        document.getElementById("changeState").innerHTML=Ajax.responseText;
    
    }
}

Ajax.send();
document.getElementById("btn").style.display="none";



 }
