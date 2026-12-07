let originalPrices=[450,20,45,30,65];
let updatedPrices=originalPrices.map(x => x + 150);
//filtr mapped array
let filteredPrices=updatedPrices.filter(x => x > 50&& x < 450);
//sum filtered array
let totalPrice=filteredPrices.reduce((a,b) => a + b, 0);
console.log("Original Prices: ", originalPrices);
console.log("Updated Prices: ", updatedPrices);
console.log("Filtered Prices: ", filteredPrices);
console.log("Total Price: ", totalPrice);
