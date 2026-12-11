function displayName(character) {
    let parentName = character.getAttribute("data-parent_names");
  
    alert(character.innerHTML+ " is the "+ parentName + " of  Smith  Jnr!." );
}

//character is the assiggned parameter name of function which receives the result of the executed function and
//displaName(this) points to is. 

//The id identifies the unique HTML element it is pointed to which is John and Mary here.
//getAttribute retries the data. 
//character.inneHTML points to John and mary.