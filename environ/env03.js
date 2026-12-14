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
