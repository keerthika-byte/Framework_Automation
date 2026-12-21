# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks.spec.js >> has title
- Location: tests\hooks.spec.js:5:6

# Error details

```
ReferenceError: configuration is not defined
```

# Test source

```ts
  1  | import {test} from '@playwright/test';
  2  | import { logger } from '../utils/loggerUtills.js';
  3  | import {config} from '../config/envConfig.js';
  4  | //beforeAll
  5  | //beforeEach
  6  | //afterAll
  7  | //afterEach
  8  | 
  9  | test.beforeAll(async() => 
  10 | {
  11 |     logger('Execution started');
  12 |     console.log('Execution started');
  13 | })
  14 | 
  15 | test.beforeEach(async ({page}) =>{
  16 |     console.log('Launching the url');
  17 |     // await page.goto('https://www.saucedemo.com/');
  18 |     const url = config.baseUrl
  19 |     const username = config.username
  20 |     console.log(url)
  21 |     console.log(username)
  22 |     await page.goto(config.baseUrl)
> 23 |     await page.locator('[id="user-name"]').fill(configuration.userName)
     |                                                 ^ ReferenceError: configuration is not defined
  24 |     await page.locator('[id="password"]').fill(configuration.passWord)
  25 |     await page.click('[id="login-button"]')
  26 | 
  27 | })
  28 | 
  29 | test.afterEach(async ({page},testInfo) =>{
  30 |     if(testInfo.status!= testInfo.expectedStatus){
  31 |         await page.screenshot({
  32 |             path: `screenshots/${testInfo.title}.png`
  33 |         })
  34 |     }
  35 | })
  36 | 
  37 | test.afterAll(async ({}) =>{
  38 |     console.log('test ended');
  39 | })
  40 | 
  41 | 
  42 | 
```