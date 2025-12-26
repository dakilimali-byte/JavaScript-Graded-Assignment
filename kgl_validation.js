// COURSEWORK 1 : KGL DATA VALIDATION SYSTEM

// Part A: Variable declaration and Type Checking

// Company Name Declaration
const companyName = "Karibu Groceries LTD";

// Minimum Tonnage Declaration
const minimumTonnage = 1000;

// Operational Declaration
let isOperational = true;

// managerName Declaration
let managerName;

// Closed Branches Declaration
let closedBranches = null;



// Type checking

console.log(`Variable: companyName    | Value: ${companyName}    | Type: ${typeof companyName}`);
console.log(`Variable: minimumTonnage | Value: ${minimumTonnage}       | Type: ${typeof minimumTonnage}`);
console.log(`Variable: isOperational  | Value: ${isOperational}           | Type: ${typeof isOperational}`);
console.log(`Variable: managerName    | Value: ${managerName}      | Type: ${typeof managerName}`);
console.log(`Variable: closedBranches | Value: ${closedBranches}           | Type: ${typeof closedBranches}`);


// Reason for using "let" or "const" on each of the variable declation


/* The variable declaration using "let" is used to declare variables whose assigned values maybe changed later on in the program while the variable declaration using "const" is used to declare variables who values must be kept  constant in the entire program and incase there is any other variable with the same name but different value, javascript prints out an error*/

// On the declaration of the Company Name, I used the "const declation"
/* I used the const declaration because it is used to declre a variable that cannot change during the running of the entire name, so the company name keeps constant as Karibu Groceries LTC. In case there is any other varriable created having the name companyName, it will log out an error since the name has already been declared to be kept constant */

// On the decalaration of the minimum tonnage, I used "const"

/* This is because at Karibu Groceries LTD, the minimum tonnage is unchangeable and it must e kept constant */

// For the rest of the variables, I used the "let" declaration because the values assigned to them can be changed at any point when running the entire program.





// Part B: String Manipulation and Validation

let dealerNameInput = " james BOND ";

// Remove whitespace
let trimmedName = dealerNameInput.trim();

//Convert to lowercase
let lowerCaseName = trimmedName.toLowerCase();

//Split into words
let wordsArray = lowerCaseName.split(" ");

// Step 4: Capitalize first letter of each word
let capitalizedWords = wordsArray.map(word => {
    return word.charAt(0).toUpperCase() + word.slice(1);
});

let cleanDealerName = capitalizedWords.join(" ");

console.log(`Clean Dealer Name : ${cleanDealerName}`);


// Validation Check using comparison operators

if (cleanDealerName.length >= 2 && cleanDealerName !== null){
    console.log ("Valid Dealer Name")
}

else {
    console.log ("Invalid Dealer Name")
}



// Part C: Conditional Logic and Business rules

let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

// Rule 1

if (userRole === 'Sales Agent'){
    console.log("Not Allowed to Record any produce Entry")
}

// Rule 2
if (procurementTonnage >= 1000){
    console.log("Tonnage is not less than 1000kg")
}

else {
    console.log("Tonnage is less than 1000kg")
}

// Rule 3

if ( parseInt (costInUgx) >= 10000){
    console.log("The cost does not have less than 5 digits")

}

else {
    console.log ("The cost has less than 5 digits")
}


// Using logical(&&) and opreatorr to create a single Boolean Expression

if (procurementTonnage >= 1000 && parseInt (costInUgx) >= 10000 == true){
    
    console.log("Procurement Record Valid")

}

else {
    console.log("Procurement Record Invalid")
}



// Part D: Arrays and Produce Management

// Creating the array
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'soybeans']

// Adding a new produce type

kglProduce.push('Green Peas')

// Removing the firat item from the array
kglProduce.shift()

// Checking the existence of "G-nuts" in the array using the appropriate method

console.log (kglProduce.includes('G-nuts'))

// Logging the final array and its length

console.log (`KGL Produces: ${kglProduce} | Array Length: ${kglProduce.length}`)



// Second Array

let branch2Produce =['Maize', 'Beans']


// Merging the two produce Arrays

let allProduce = kglProduce.concat(branch2Produce)

console.log (allProduce)










