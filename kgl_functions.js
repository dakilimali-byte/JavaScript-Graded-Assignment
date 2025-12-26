
// COURSEWORK 2 : KGL INVENTORY PROCESSING SYSTEM

// PART A: FUNCTION IMPLEMENTATION

// 1. Writing the function

function calculateProcurementCost (tonnageInKg , pricePerKg) {
    if (typeof tonnageInKg !== "number"  |  typeof pricePerKg !== "number"){
        return "Invalid Input";
    }

    if (tonnageInKg < 0 | pricePerKg < 0) {
        return "Invalid Input";
    }

    let totalCost = tonnageInKg * pricePerKg ;

    return totalCost;

}

  console.log (calculateProcurementCost(5000,5))

//  2.  Arrow Function

const validateBuyerName = (buyerName) => {
  if (buyerName.length >= 2) {
    return true
  } else {
    return false
  }
}

console.log(validateBuyerName("Daniel"))

// 3. Using the switch statement

const checkUserAuthorisation = (role) => {
    switch (role){
        case "Manager":
            return "procurement_and_sales";

        case "Sales Agent":
            return "sales_only";

        case "Director":
            return "view_aggregations";

        default:
            return "unauthorised";

    }
}

console.log(checkUserAuthorisation("Manager"))



// PART B: Object Creation and Manipulation

const createSalesRecord =  (produceName, tonnage, buyerName, amountPaid) =>({

   id: Math.floor(Math.random() * 9000) + 1000,
   produceName: produceName,
   tonnageInKgs: tonnage,
   buyerName: buyerName,
   amountPaid: amountPaid,
   salesDate: new Date(),
   isCreditSale: false
   
})


// 5. The Sales Record Object

const salesRecord = createSalesRecord("Maize", 1500, "Daniel", 450000)
salesRecord.branch = "Maganjo"
salesRecord.isCreditSale = true
salesRecord ["dueDate"] = new Date ("2026-01-10")

const propertyNames = Object.keys (salesRecord)

console.log (propertyNames)


// 6. for...in loop

for (const key in salesRecord) {
    console.log(`Property: ${key}, Value: ${salesRecord[key]}`);
}


// PART C : LOOP IMPLEMENTATION AND DATA 

// 7. An array of daily procurement per week

let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

let totalTonnage = 0

for (let i=0; i < weeklyTonnage.length; i++) {
    totalTonnage += weeklyTonnage[i]
}

let averageTonnage = totalTonnage / weeklyTonnage.length

console.log (`"Total weekly Tonnage:" ${totalTonnage}`)
console.log (`"Average daily Tonnage:" ${averageTonnage}`)

// 8

const salesRecords = [
    createSalesRecord("Maize", 1500, "James", 300000),
    createSalesRecord("Beans", 800, "Sarah", 120000),
    createSalesRecord("Rice", 1200, "Daniel", 500000),
    createSalesRecord("Cassava", 600, "Grace", 90000),
    createSalesRecord("Sorghum", 1000, "Peter", 200000)
]

salesRecords[1].isCreditSale = true
salesRecords[3].isCreditSale = true

let creditSalesCount = 0;

for (const record of salesRecords) {

    if (record.isCreditSale !== true) {
        continue;
    }

    creditSalesCount++;
}

console.log(`Total credit sales: ${creditSalesCount}`)


// 9. The Inventory Array

let inventory = [
    { name: 'Beans', tonnage: 500 },
    { name: 'Maize', tonnage: 0 },
    { name: 'G-nuts', tonnage: 300 }
];

for (let i = 0; i < inventory.length; i++) {

    if (inventory[i].tonnage === 0) {
        console.log(`Manager Alert: ${inventory[i].name} is out of stock`);
        break; 
    }
}









