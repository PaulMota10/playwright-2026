import {BasePage} from "./base-page.js"

export class LoginPage extends BasePage{

    private usernameImput: string = "@username"
    private passwordInput: string = "@password"
    private submitButton: string = ".login-btn"

    constructor(baseUrl:string){
        super(baseUrl)
    }

    typeUsername(username:string){
       console.log(`Typing "${username} in ${this.usernameImput}"`) 
    }

    typePassword(password:string){
       console.log(`Typing "${password} in ${this.passwordInput}"`) 
    }

    enterCredentials(username: string, password:string): void{
        console.log(`Typing "${username} in ${this.usernameImput}"`)
        console.log(`Typing "${password} in ${this.passwordInput}"`)
    }

    clickLogin():void{
        console.log(`Clicking on ${this.submitButton}`)
    }

    perfomLogin(username:string, password:string){
        this.navigate("/login")
        this.waitForLoad()
        this.enterCredentials(username,password)
        this.clickLogin()
        console.log("Login action completed!")
    }
}

const loginPageDemo = new LoginPage("https://omnipizza-frontend.onrender.com/")
loginPageDemo.perfomLogin("admin", "Test123!")