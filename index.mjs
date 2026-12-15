import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

function drawCard(){
    let num = Math.floor(Math.random() * (13 - 1 + 1)) + 1;
    if (num > 10) {
        num = 10;
    }
    return num;
}



// takes array of cards, calculates sum. if ace can be used as 11, sum is calculated with 11, if will
// surpass 21, ace is used as 1.
function calculateSum(cards) {
    let sum = 0;
    let aceCount = 0;
    for (const card of cards) {
        if (card === 1) {
            aceCount++;
        }
        sum += card;
    }
    if (aceCount > 0 && sum + 10 <= 21) {
        sum += 10;
    }
    return sum;
}

const rl = readline.createInterface({ input, output }); 

// initialize user's first 2 cards and print
let firstCard = drawCard();
let secondCard = drawCard();
const userCards = [firstCard, secondCard];
let userSum = calculateSum(userCards);
console.log("Your cards: " + firstCard + ", " + secondCard);
console.log("Your sum: " + userSum);
if (userSum == 21) {console.log("You win!"); process.exit();}

// initialize dealer's first card and print
let dealerFirstCard = drawCard();
const dealerCards = [dealerFirstCard];
console.log("Dealer's first card: " + dealerFirstCard);
let dealerSum = dealerFirstCard;

// let user choose to draw cards while user sum is less than 21
while (userSum != 21) {
    if (userSum > 21) {console.log("You lose."); process.exit()}

    const answer = await rl.question("Do you want to draw a card? (Y/N) ");
    if (answer.trim().toUpperCase() == "Y") {
        let newCard = drawCard();
        console.log("Drew a card: " + newCard);
        userCards.push(newCard);
        userSum = calculateSum(userCards);
        console.log("Your sum: " + userSum);
    } else if (answer.trim().toUpperCase() == "N") {
        console.log("OK, these are your cards: " + userCards.toString());
        break;
    } else {
        console.log("Invalid input, try again.");
        continue;
    }
    
    if (userSum == 21) {
        console.log("These are your cards: " + userCards.toString());
        console.log("Your sum: " + userSum);
        console.log("You win!");
        process.exit();
    }``
}

// dealer flips own cards
console.log("\nDealer's turn!");
while (dealerSum < 17) {
    let newDealerCard = drawCard();
    console.log("Dealer drew a card: " + newDealerCard);
    dealerCards.push(newDealerCard);
    dealerSum = calculateSum(dealerCards);
    console.log("Dealer's sum: " + dealerSum);
}

console.log("Your sum: " + userSum);
if (dealerSum > userSum) {
    console.log("You lose.");
} else {
    console.log("You win!");
}

rl.close();
process.exit();