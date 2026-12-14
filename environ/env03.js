let count = 0;

let sunny = { 
    info: ["sunflower", "Baker", "Guide", "Friend","Somewhere on this page","Small litte guy","Not from this world"]
}

$("#reveal-button").click(function() 
{count = count + 1; let arrayPosition = count - 1;
 let currentinfo = sunny.info[arrayPosition]; 
    console.log(count);cons