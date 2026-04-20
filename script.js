
        // external linking
       // console.log("Hello world from external linking");

let number = 40;
let guess = 0;

do {
    guess = parseInt(prompt('guess a number'));
    if (guess == number) {
        alert('winner');
        break;
    }
} while (guess != 0);

