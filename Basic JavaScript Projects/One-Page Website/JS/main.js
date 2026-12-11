function openModal() {// function declaration

  document.getElementById("myModal").style.display = "block"; // display block
}

function closeModal() { 
  document.getElementById("myModal").style.display = "none"; //hide display
}

var slideIndex = 1; // assigns variable
showSlides(slideIndex);

function plusSlides(n) { // declares function
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) { // declares function
  var i; //assignes varies i
  var slides = document.getElementsByClassName("mySlides"); //assign imagesto variable slides
  var dots = document.getElementsByClassName("demo");
  var captionText = document.getElementById("caption");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
      dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  captionText.innerHTML = dots[slideIndex-1].alt; //dipslays picture alternate name
}