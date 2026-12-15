import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

// Draws a random number between 1 and 13. Numbers after 10 are changed to face cards.
function drawCard(){
    let card = Math.floor(Math.random() * (13 - 1 + 1)) + 1;
    switch (card) {
        case 1:
            card = "A";
            break;
        case 11:
            card = "J";
            break;
        case 12:
            card = "Q";
            break;
        case 13:
            card = "K";
            break;
    }
    return card;
}

// takes array of cards, calculates sum. if ace can be used as 11, sum is calculated with 11, if will
// surpass 21, ace is used as 1.
function calculateSum(cards) {
    let sum = 0;
    let aceCount = 0;
    for (let card of cards) {
        if (card === "A") {
            aceCount++;
            card = 1;
        } else if (card === "J" || card === "Q" || card === "K") {
            card = 10;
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
console.log("Your cards: " + userCards.toString());
console.log("Your sum: " + userSum);
if (userSum == 21) {console.log("You win!"); process.exit();}

// initialize dealer's first card and print
let dealerFirstCard = drawCard();
const dealerCards = [dealerFirstCard];
console.log("Dealer's first card: " + dealerFirstCard);
let dealerSum = calculateSum(dealerCards);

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
        console.log("Your cards: " + userCards.toString());
        break;
    } else {
        console.log("Invalid input, try again.");
        continue;
    }
    
    if (userSum == 21) {
        console.log("Your cards: " + userCards.toString());
        console.log("Your sum: " + userSum);
    }
}

// dealer flips own cards
console.log("\nDealer's turn!");
while (dealerSum < 17) {
    let newDealerCard = drawCard();
    console.log("Dealer drew a card: " + newDealerCard);
    dealerCards.push(newDealerCard);
    console.log("Dealer's cards: " + dealerCards.toString());
    dealerSum = calculateSum(dealerCards);
    console.log("Dealer's sum: " + dealerSum + "\n");
    
    if (dealerSum > 21) {
        console.log("Dealer's sum is over 21, you win!");
        process.exit();
    }
}

console.log("Your sum: " + userSum);
if (dealerSum > userSum) {
    console.log("You lose.");
} else if (dealerSum == userSum) {
    console.log("Both hands have equal value; push (tie).");
} else {
    console.log("You win!");
} 

rl.close();
process.exit();