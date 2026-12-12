import { measureMemory } from "node:vm"

const baseURL: string = "https://omnipizza-frontend.onrender.com"
console.log(`Base URL: ${baseURL}`)

//enum: es una lista cerrada, Investigar....
enum MarketCode {
    MX = "MX",
    US = "US",
    CH = "CH",
    JP = "JP",
    SA = "SA",
}

const selectedMarket = MarketCode.JP
console.log(`Mercado: ${selectedMarket}`)

const pizzaPrice: number = 1200
const quatity: number = 2
const subtotal: number = pizzaPrice * quatity

const isCheckoutReady: boolean = subtotal > 0
console.log(`Listo para checkout?: ${isCheckoutReady}`)

const marketCode: string[] = ["MX", "US", "CH", "JP", "SA"]
console.log(`Mercados: ${marketCode.length} - Primero: ${marketCode[0]}`)

for(let i=0; i < marketCode.length; i++){
    console.log(`Mercado ${i +1}: ${marketCode[i]}`)
}

marketCode.forEach((market) =>{
    console.log(`Mercado: ${market}`)
})

for(const market of marketCode){
    console.log(`Mercado: ${market}`)
}

let httpResponse: [number, string, boolean] = [404, "Not Found", true]
let loginResults: [boolean, string] = [true, "Login Successful"]
console.log(`HTTP Response: ${httpResponse}`)
console.log(`Login result: ${loginResults[0]}. msj= ${loginResults[1]}`)

let httpResponses: [number, string][]=[
    [200, "ok"],
    [201, "Created"],
    [400, "Bad request"],
    [404, "Not Found"],
    [500, "Internal Server Error"]
]

httpResponses.forEach(([code,message], index)=>{
    console.log(`Caso #${index + 1}: ${code} -> ${message}`)
})