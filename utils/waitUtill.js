export async function waitFor(){
    await locator.waitFor({
           state : 'visible',
           timeout : 60000
    })
}