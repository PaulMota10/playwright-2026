console.log("Hello QA World")

const enviroment: string = "QA"  //Variable tipo constante

console.log("Hello automation " + enviroment)

// String interpolation + Mejor forma de visualizar console.log
console.log(`Hello Automation ${enviroment}`)

let testRun: number = 0 //Variable que se puede actualizar su valor
testRun = testRun +3
console.log(`Test ejecutados: ${testRun}`)

console.log(`Node: ${process.version}`)
