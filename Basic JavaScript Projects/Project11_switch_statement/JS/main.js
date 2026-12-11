function checkGenre() {
    let genre_output;
    let genre_input=document.getElementById("genre").value.trim(). toLowerCase();

    let genre_string=" is a great choice!";

    switch(genre_input){
        case"action":
            genre_output=genre_input.charAt(0).toUpperCase() + genre_input.slice(1) + genre_string;
            break;
        case"comedy":
            genre_output=genre_input.charAt(0).toUpperCase() + genre_input.slice(1) + genre_string;
            break;
        case"drama":
            genre_output=genre_input.charAt(0).toUpperCase() + genre_input.slice(1) + genre_string;
            break;
        case"horror":
            genre_output=genre_input.charAt(0).toUpperCase() + genre_input.slice(1) + genre_string;
            break;  
        default:
            genre_output="Please enter a valid movie genre!";

    }
    document.getElementById("result").innerHTML=genre_output;

}