import {test} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';
//import {classname} from 'filename'
import userData from '../test-data/data.json'
//there is no clsname from data.json, so u have to create a variable name that is called as userData

test('validate the login', async({page})=>{
  //const variablename = new classname(Passes the current test's browser page to the class constructor)
  const loginPage = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/')
  await loginPage.login(userData.validUser.username,userData.validUser.password)
 // await loginPage.login(userData.invalidUser.username,userData.invalidUser.password)
})

test('Invalidator', async({page})=>{
  const loginPage = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/')
 // await loginPage.login(userData.validUser.username,userData.validUser.password)
  await loginPage.login(userData.invalidUser.username,userData.invalidUser.password)
})

//feature : validate the application
