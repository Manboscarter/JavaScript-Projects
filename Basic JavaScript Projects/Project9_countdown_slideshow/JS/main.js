 function myCount(){// declares the function
    let x = document.getElementById("seconds").value;

function tick(){// declares the function
    x = x-1; // assigns the variable
    timer.innerHTML=x;

    let y=setTimeout(tick,1000); //sets time out

    if (x== -1) {
        alert("Time's Up"); //text output displayed
        clearTimeout(y);
        timer.innerHTML="";
    }
}
tick();// calls the function


 }


let currentSlide = 0;

function showSlides() {

  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");

  // Hide all slides
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Move to next slide
  currentSlide++;

  // Start again if we reach the end
  if (currentSlide > slides.length) {
    currentSlide = 1;
  }

  // Remove active from all dots
  for (let i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }

  // Show current slide
  slides[currentSlide - 1].style.display = "block";

  // Highlight current dot
  dots[currentSlide - 1].className += " active";

  // Repeat after 2 seconds
  setTimeout(showSlides, 2000);
}

// Start the slideshow
showSlides();




 
 





