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
    let userNumber = prompt("Between 1-10, which number will change the page?");

    if (userNumber == whatNumber){ $("#page").css("background-color", "black").animate({"max-width": "2000px"});}

    else {$("#page").css().animate({"max-width": "500px"});}
}

$("#star2").click(function () {askNumber(5); });