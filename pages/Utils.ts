import {Page} from "@playwright/test";
export class Utils
{
    page:Page

    constructor(page:Page)
    {

        this.page=page


    }
    public async Url(url:string)
    {
        await this.page.goto(url)

    }
   public async Other_Browser_Actions()
   {
       await this.page.reload()
       await this.page.goBack()
       await this.page.goForward()
   }
   public async Other_browser_page_close()
   {
       await this.page.close()

   }
   public async bring_to_front()
   {
       await this.page.bringToFront()

   }



}
