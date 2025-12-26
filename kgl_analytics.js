// COURSEWORK 3: KGL ANALYTICS AND REPORTING SYSTEM

let procurementRecords = [
    {
        id: 1001,
        dealerName: "Daniel Akilimali",
        produceType: "Maize",
        tonnageInKgs: 1500,
        costInUgx: 450000,
        procurementDate: new Date("2025-03-10")
    },
    {
        id: 1002,
        dealerName: "Akilimali Supplies",
        produceType: "Beans",
        tonnageInKgs: 800,
        costInUgx: 320000,
        procurementDate: new Date("2025-03-12")
    },
    {
        id: 1003,
        dealerName: "Yahaya Supplies",
        produceType: "Rice",
        tonnageInKgs: 1200,
        costInUgx: 600000,
        procurementDate: new Date("2025-05-15")
    },
    {
        id: 1004,
        dealerName: "Kampala Produce Ltd",
        produceType: "G-nuts",
        tonnageInKgs: 500,
        costInUgx: 275000,
        procurementDate: new Date("2025-07-18")
    },
    {
        id: 1005,
        dealerName: "Paul Shop",
        produceType: "Sorghum",
        tonnageInKgs: 1000,
        costInUgx: 350000,
        procurementDate: new Date("2025-07-20")
    },
    {
        id: 1006,
        dealerName: "Rahwa Enterprises",
        produceType: "Cassava",
        tonnageInKgs: 2000,
        costInUgx: 500000,
        procurementDate: new Date("2025-07-22")
    }
]

// 2

let procurementWithCostPerKg = procurementRecords.map(record => {
    return {
        ...record,
        costPerKg: record.costInUgx / record.tonnageInKgs
    }
})


let newProcurementArray = procurementRecords.filter(record => {
    return record.tonnageInKgs >= 1000
})

console.log(newProcurementArray)

console.log("Number of large procurements:", newProcurementArray.length)


// Calculate total tonnage
let totalTonnage = procurementRecords.reduce((sum, record) => {
    return sum + record.tonnageInKgs
}, 0)

// Calculate total cost
let totalCost = procurementRecords.reduce((sum, record) => {
    return sum + record.costInUgx
}, 0)

console.log(`Total tonnage procured: ${totalTonnage} kgs`)
console.log(`Total cost of procurement: UGX ${totalCost}`)


// PART B: SETS OF UNIQUE DATA MANAGEMENT

function getUniqueDealers(procurementRecords) {
    let dealerSet = new Set()

    for (let record of procurementRecords) {
        dealerSet.add(record.dealerName)
    }

    return Array.from(dealerSet)
}

let uniqueDealers = getUniqueDealers(procurementRecords);
console.log(uniqueDealers)


// Create a Set of authorized roles
const authorizedRoles = new Set();
authorizedRoles.add("Manager");
authorizedRoles.add("Director");

function isAuthorizedForProcurement(userRole) {
    return authorizedRoles.has(userRole);
}

console.log(isAuthorizedForProcurement("Manager")); 
console.log(isAuthorizedForProcurement("Director")); 
console.log(isAuthorizedForProcurement("Buyer"));   
console.log(isAuthorizedForProcurement("Supervisor")); 


// PART C: MAPS FOR PRICE MANAGEMENT

const kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800],
    ['Cow peas', 6000],
    ['G-nuts', 7200],
    ['Soybeans', 5800]
])

function calculateSaleTotal(produceName, tonnageInKgs) {
    let pricePerKg = kglPriceList.get(produceName)

    if (pricePerKg === undefined) {
        return "Price not found"
    }

    return pricePerKg * tonnageInKgs
}

console.log(calculateSaleTotal("Beans", 100))
console.log(calculateSaleTotal("G-nuts", 50))
console.log(calculateSaleTotal("Wheat", 200))

let highestPrice = 0

for (let [produce, price] of kglPriceList) {
    console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`)

    if (price > highestPrice) {
        highestPrice = price
    }
}

console.log(`Highest price in the Map: ${highestPrice} UgX`)















