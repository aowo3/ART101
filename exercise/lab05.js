function askNumber(whatNumber){
    let userNumber = prompt("Guess 1-10?");

    if (userNumber == whatNumber){  $("#output").html("You got it right!!");}

    else {$("#output").html("You got it wroooong!");}
}

$("#good-button").click(function () {
    askNumber(3);

});