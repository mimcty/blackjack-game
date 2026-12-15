import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';


function calculateSum(sum, newCard) {
    if (sum == 1) {
        [sum, newCard] = [newCard, sum];
    }
    if (newCard == 1 && sum + 11 < 21) {
        newCard = 11;
    }
    sum += newCard;
    return sum;
}

let firstCard = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
let secondCard = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
const cards = [firstCard, secondCard];
let userSum = calculateSum(firstCard, secondCard);
console.log("Your cards: " + firstCard + ", " + secondCard);

let dealerFirstCard = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
console.log("Dealer's first card: " + dealerFirstCard);

while (userSum != 21) {
    if (userSum > 21) {console.log("You lose.")}

    const rl = readline.createInterface({ input, output });
    const answer = await rl.question("Do you want to draw a card? Type 'Y' for yes and 'N' to stop here.");
    if (answer == "Y") {
        let newCard = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
        console.log("Drew a card: " + newCard);
        userSum = calculateSum(userSum, newCard);
        console.log("Your sum: " + userSum);
        cards.push(newCard);
    } else if (answer == "N") {
        console.log("These are your cards: " + cards.toString());
        break;
    }
    
    if (userSum == 21) {
        console.log("These are your cards: " + cards.toString());
        console.log("Your sum: " + userSum);
        console.log("You win!");
        process.exit();
    }``
}

// dealer flips cards
let dealerSum = dealerFirstCard;
console.log("Dealer's turn:");
while (dealerSum < 17) {
    let newDealerCard = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
    console.log("Dealer drew a card: " + newDealerCard);
    dealerSum = calculateSum(dealerSum, newDealerCard);
    console.log("Dealer's sum: " + dealerSum);
}

console.log("Your sum: " + userSum);
if (dealerSum > userSum) {
    console.log("You lose.");
} else {
    console.log("You win!");
}

process.exit();