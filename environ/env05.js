$(document).ready(function(){ $("#ebutton").click(function() { $(".main").animate({opacity: 0.7}, "slow");})
})

$(document).ready(function(){ $("#ebutton").click(function() { $(".top").hide("slow");})
})

function askNumber(whatNumber){
    let userNumber = prompt("Between 1-10, which number will change the page?");

    if (userNumber == whatNumber){ $("#page").css("background-color", "black").animate({"max-width": "2000px"});}

    else {$("#page").animate({"max-width": "450px"});}}

$("#star2").click(function() {askNumber(5); })

$(document).ready(function(){ $("#reveal-button").click(function() { $("#guide").slideUp(2500).animate({"width": "500px"});
    $("#guide p").text("My name is Sunny... explore around");
    $("#guide").slideDown(2000);
    $("#guide img").css({"transform": "rotate(180deg)"}) })
})

$(document).ready(function() { $("#moon").mouseover(function() {$("#moon").css("background-color","#ffc773");})
    $("#moon").mouseout(function() {$("#moon").css("background-color","white");})
})

$(document).ready(function() { $("#sun").mouseover(function() {$("#sun").css("background-color","white");})
    $("#sun").mouseout(function() {$("#sun").css("background-color","#ffc773");})
})