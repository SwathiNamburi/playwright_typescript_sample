
// Function to simulate ordering food
function orderFood(dish: string, callback: { (food: any): void; (arg0: string): void; }) {
    console.log(`🧑‍🍳 Order placed for ${dish}. Cooking...`);
    let timeToWait: number | undefined;
    if (dish === 'Pasta') {
        timeToWait = 2000
    }
    if (dish === 'Pizza') {
        timeToWait = 5000
    }

    // Simulate cooking time with setTimeout
    setTimeout(() => {
        console.log(`${dish} is ready!`);
        callback(`${dish}`); // Call the callback function
    }, timeToWait); // seconds delay
}

// Callback function that runs after the food is ready
function eatFood(food: string) {
    console.log(food + "Eating the food  now. Yum!");
}


orderFood('Pizza', eatFood)