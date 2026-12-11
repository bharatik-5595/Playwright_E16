// import {test} from '@playwright/test'

// test ("test1", async({page})=>{
//     console.log("test1");
// })
// test ("test2", async({page,browserName})=>{
//     test.skip(browserName === 'chromium');
//     console.log("test2");
// })
// test ("test3", async({page})=>{
//     console.log("test3");
// })

import {test} from '@playwright/test'

test ("test1", async({page})=>{
    console.log("test1");
})
test.only ("test2", async({page,browserName})=>{
    test.skip(browserName === 'chromium');
    console.log("test2");
})
test.only ("test3", async({page})=>{
    console.log("test3");
})