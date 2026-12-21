export class Baseclass{
    constructor(page){
        this.page = page;
    }

    async clickElement(locator){
        await locator.click();
    }

    async fillText(locator, text){
        await locator.fill(text);
    }

    async getText(locator){
        return await locator.textContent();
    }
}