let count = 0;

let buttonCreature = {
    name: "Fridge",
    species: "Orange Cat",
    favoriteFood: "Churu",
    favoriteactivity: "Watching my humans",
    moods: ["sleepy", "gassy", "hungry", "playful", "curious", "meow", "*screech noise*","sneaky",]};

$("#needy-button").click(function () { count = count + 1; let arrayPosition = count - 1;
    let currentMood = buttonCreature.moods[arrayPosition]; 
    console.log(count);console.log(arrayPosition); console.log(currentMood); 
    
    
    let message = "<p>You pet me " + count + " times.</p>";
    message = message + "<p>I am feeling... " + currentMood + ".</p>"; 
    message = message + "<p>You may know may me as " + buttonCreature.name + ".</p>";
    message = message + "<p>I am the best of cats as I am a " + buttonCreature.species + ".</p>";
    message = message + "<p>The best food is from the brand " + buttonCreature.favoriteFood + ".</p>";
    message = message + "<p> My favorite activity is " + buttonCreature.favoriteactivity + ".</p>";

    
    $("#output").html(message); 
});

