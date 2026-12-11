 function changeText() {
    let x=document.getElementsByClassName("change_text");

    x[0].innerHTML="The brave rules the world!";
 }


 function myCanvas() {
   let b= document.getElementById("my_canvas")
   let c= b.getContext("2d");

   c.fillStyle="red";
   c.fillRect(10,10, 150,80);
 }


 function myCanvas2(){
   let d= document.getElementById("my_canvas2");
   let e= d.getContext("2d");

   let gradient= e.createLinearGradient(0,0,170,0);
   gradient.addColorStop(0,"green");
   gradient.addColorStop(1,"tomato");

  e.fillStyle = gradient;
   e.fillRect(20,20,150,100);




 }