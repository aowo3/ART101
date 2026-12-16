let count = 0;

let sunny = { 
    info: ["sunflower", "Baker", "Guide", "Friend","on this page(above the button)","Small litte guy","NOT from this world"]
}

$("#reveal-button").click(function() 
{count = count + 1; let arrayPosition = count - 1;
 let currentinfo = sunny.info[arrayPosition]; 
    console.log(count);console.log(arrayPosition);console.log(currentinfo); 


    let message = "<p> Fun Fact # " + count + "</p>";
    message = message + "<p> Sunny is a " + currentinfo + " </p>";

    $("#env-output").html(message); 
});


$(document).ready(function(){ $("#ebutton").click(function() { $(".top").hide();})
})

$(document).ready(function(){ $("#ebutton").click(function() { $(".main").animate({opacity: 0.7}, "slow");})
})


function askNumber(whatNumber){
    let userNumber = prompt("Guess 1-10?");

    if (userNumber == whatNumber){ $("#page").addClas("blue");}

    else {$("#page").show();}
}

$("#star2").click(function () {askNumber(3); });