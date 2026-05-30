import { Login_Page } from "../pages/Login_Page";
import {test} from "@playwright/test"
import { Utils } from "../pages/Utils";

test("Loginpage",async({page})=>{

      const util=new Utils(page)
      const Loginpage=new Login_Page(page);

      await util.Url("https://www.facebook.com/")
      
      await Loginpage.LoginPage("Dharaka","Sundar")
      
      

})

