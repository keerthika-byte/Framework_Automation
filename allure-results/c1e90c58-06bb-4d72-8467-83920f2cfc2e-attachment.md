# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks.spec.js >> has title
- Location: tests\hooks.spec.js:5:6

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

# Test source

```ts
  1  | import {test} from '@playwright/test';
  2  | import { logger } from '../utils/loggerUtills.js';
  3  | import {config, configuration} from '../config/envConfig.js';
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
> 15 | test.beforeEach(async ({page}) =>{
     |      ^ Test timeout of 30000ms exceeded while running "beforeEach" hook.
  16 |     console.log('Launching the url');
  17 |     // await page.goto('https://www.saucedemo.com/');
  18 |     
  19 |     await page.locator('[id="user-name"]').fill(configuration.userName)
  20 |     await page.locator('[id="password"]').fill(configuration.passWord)
  21 |     await page.click('[id="login-button"]')
  22 | 
  23 | })
  24 | 
  25 | test.afterEach(async ({page},testInfo) =>{
  26 |     if(testInfo.status!= testInfo.expectedStatus){
  27 |         await page.screenshot({
  28 |             path: `screenshots/${testInfo.title}.png`
  29 |         })
  30 |     }
  31 | })
  32 | 
  33 | test.afterAll(async ({}) =>{
  34 |     console.log('test ended');
  35 | })
  36 | 
  37 | 
  38 | 
```