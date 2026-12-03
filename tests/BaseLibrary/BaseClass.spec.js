export class BaseClass{
/**
 * @param {import('playwright').Page} page
 * @param {import('playwright').expect} expect
 */



    constructor(page,expect){
        this.page=page;
        this.expect=expect;

    }



 async launchbrowserandgotourl(url){
    await this.page.goto(url);

 }
async closebrowser(){

}



}