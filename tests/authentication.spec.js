// import {test,expect} from '@playwright/test'
// REST Assured
// given - headers, when - method , then - validation 

//toBe - javascript assesrtion
//toBeVisible - playwright Assertion

// for in - to check this object is this in array

import { test, expect } from '@playwright/test'


test('Api validation', async ({ request }) => {
    //Basic Auth
    const username = 'apibee'
    const password = 'password123'
    const response = await request.get("https://api.testingapis.com/api/auth", {
        headers: {
            Authorization: 'Basic' + Buffer.from(`${username}:${password}`).toString('base64')
        }
    })
    console.log(response)
    console.log(response.headers)

    //Bearer Token

    const token = 'apibee-token-123'
    const response1 = await request.get('https://api.testingapis.com/api/auth/bearer', {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    console.log(response1)

    //API Key

    const apikey = 'apibee-key-123'
    const response2 = await request.get('https://api.testingapis.com/api/auth/api-key/cookie', {
        headers: {
            "Cookie": `api_key=${apikey}`,
        }
    })
    console.log(response2)
})

