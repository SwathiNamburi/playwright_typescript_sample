
// Asynchronous function to simulate ordering food
async function orderFood(dish) {

    return new Promise((resolve, reject) => {
        console.log(`🧑‍🍳 Order placed for ${dish}. Cooking...`);
        let timeToWait;
        if (dish === 'Pasta') {
            timeToWait = 2000
        }
        if (dish === 'Pizza') {
            timeToWait = 5000
        }

        // Simulate cooking time with setTimeout
        setTimeout(() => {
            console.log(`✅ ${dish} is ready!`);
            resolve(eatFood(`${dish}`)); // Call the callback function
        }, timeToWait); // 3 seconds delay
    })
}

// Callback function that runs after the food is ready
function eatFood(food) {
    console.log(food + "😋 Eating the food  now. Yum!");
}

// Immediately-invoked async function to run both tests in parallel
(async () => {
    try {
        await Promise.all([
            orderFood('Pizza', eatFood),
            orderFood('Pasta', eatFood),
        ]);
    } catch (err) {
        console.error('❌ One of the tests failed:', err);
    }
})();
