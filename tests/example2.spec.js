import {test} from '@playwright/test'
import { LoginPage } from '../pages/loginPage';
import userData from '../test-data/data.json'

test('validate the login', async({page})=>{
  const loginPage = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/')
  await loginPage.login(userData.validUser.username,userData.validUser.password)
 // await loginPage.login(userData.invalidUser.username,userData.invalidUser.password)
})

test('Invalidate the login', async({page})=>{
  const loginPage = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/')
 // await loginPage.login(userData.validUser.username,userData.validUser.password)
  await loginPage.login(userData.invalidUser.username,userData.invalidUser.password)
})

//feature : validate the application
