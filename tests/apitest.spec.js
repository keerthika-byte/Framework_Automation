// import {test,expect} from '@playwright/test'
// REST Assured
// given - headers, when - method , then - validation 

//toBe - javascript assesrtion
//toBeVisible - playwright Assertion

// for in - to check this object is this in array

import { test, expect } from '@playwright/test'


test('Api validation', async ({ request }) => {
    //GET
    const res_get = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const reBody_get = await res_get.json();
    console.log(reBody_get);
    await expect(res_get.status()).toBe(200)
    console.log(res_get.status())

    //POST
    const res = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            title: 'foo',
            body: 'bar',
            userId: 1,
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const reBody = await res.json();
    console.log(reBody);
    expect(reBody.title).toBe("foo");
    expect(reBody).toHaveProperty('title')
    await expect(res.status()).toBe(201)
    console.log(res.status())

    //UPDATE 
    const res_update = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            id: 1,
            title: 'API test',
            body: 'bar',
            userId: 1,
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const reBody_update = await res_update.json();
    console.log(reBody_update);
    await expect(res_update.status()).toBe(200)
    console.log(res_update.status())

     //patch 
    const res_patch = await request.patch('https://jsonplaceholder.typicode.com/posts/1', {
        data: {
            id: 1,
            title: 'test',
            body: 'bar',
            userId: 1,
        },
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }
    });
    const reBody_patch = await res_patch.json();
    console.log(reBody_patch);
    await expect(res_patch.status()).toBe(200)
    console.log(res_patch.status())

     //DELETE 
    const res_DELETE  = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    const reBody_Delete = await res_DELETE.json();
    console.log(reBody_Delete);
    await expect(res_DELETE.status()).toBe(200)
    console.log(res_DELETE.status())
})

