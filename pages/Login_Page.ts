import {Locator ,Page} from '@playwright/test'

export class Login_Page
{
    page:Page 

    UserName:Locator;
    Password:Locator;
    Login_button:Locator

    constructor(page:Page)
    {
        this.page=page
        this.UserName=page.locator(`[name="email"]`);
        this.Password=page.locator(`[type="password"]`)
        this.Login_button=page.getByRole('button', { name: 'Log in' })
        

    
}
public async LoginPage(UserName:string,Password:string)
    {
        await this.UserName.fill(UserName)
        await this.Password.fill(Password)
        await this.Login_button.click()

    }
}