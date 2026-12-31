import { Baseclass } from "./basePage"; //Imports the Baseclass from the baseclass.js file.
// import {waitForElement} from "../utils/waitForElement"; //Imports the waitForElement function from the utils/waitForElement.js file.
import { clearScreenDown } from "node:readline";

export class LoginPage extends Baseclass {  //Makes the class available to other files.
    //locators are initialized here
    constructor(page){
        super(page); //const base = new base//Calls the constructor of the parent class (Baseclass) and passes the page object to it.
        this.page = page;
        this.userInput =  page.getByPlaceholder("Username")//this - Refers to the current LoginPage object.
        this.password =  page.getByPlaceholder("Password")
        this.loginbtn = page.locator ('//input[@class="submit-button btn_action"]')
    }

    async navigate(){clearScreenDown
        await this.page.goto('/')
        console.log("test")
    }
 
    //browser actions will happens here
    async login(username,password){
        // await this.userInput.fill(username);
        // await this.password.fill(password);
        // await this.loginbtn.click();g
        await waitForElement(this.userInput); 
        await this.fillText(this.userInput, username); //Fills the username input field with the provided username.
        await this.password.fill(password); //Fills the password input field with the provided password.
        await this.clickElement(this.loginbtn); //Clicks the login button.
    }
}