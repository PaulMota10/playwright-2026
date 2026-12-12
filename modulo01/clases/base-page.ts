import { time } from "node:console"
import path from "node:path"

export class BasePage{
    // Visibilidad
    protected _baseUrl: string
    private _timeout: number = 30_000

    constructor(baseUrl : string){
        this._baseUrl = baseUrl
    }

    //getter y seters --------- Accesors y mutantos
    get baseUrl():string{
        return this._baseUrl
    }

    get timeout(): number{
        return this._timeout
    }

    set timeout(timeValue: number){
        if(timeValue < 0){
            console.log("Error: timeout can't be negative. Keeping previous value.")
        }

        this._timeout = timeValue
        console.log(`Timeout seet to: ${timeValue}ms`)
    }

    navigate(path:string): void{
        console.log(`Navigating to: ${this._baseUrl}${path}`)
    }

    navigateArrow = (path:string): void =>{
    console.log(`Navigate to: ${this._baseUrl}${path} `)
    }

    waitForLoad():void{
        console.log(`Waiting up to: ${this._timeout}ms for the page to load...`)
    }
}

/*const basePagedemo = new BasePage("https://omnipizza-frontend.onrender.com/")
console.log(`BaseUrl (getter): ${basePagedemo.baseUrl}`)
basePagedemo.navigate("/checkout")
basePagedemo.waitForLoad()
*/

