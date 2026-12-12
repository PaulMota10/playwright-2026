import type { WebActions } from "./web-actions.js";
import { PlaywrightHelper } from "./playwright-helper.js";

function addToCartFlow(ui:WebActions):void{
    ui.click("#add-cart")
    const title = ui.getText(".product-title")
    console.log(`     -> product title ${title}`)
    console.log(`.    -> Checkout visible: ${ui.isVisible("#checkout-btn")}`)
}

addToCartFlow(new PlaywrightHelper)