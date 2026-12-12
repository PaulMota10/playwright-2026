import type { WebActions } from "./web-actions.js";
export class PlaywrightHelper implements WebActions{
    click(element:string):void{
        console.log(`[Playwright] page.locator("${element}").click()`)
    }

    getText(element:string):string{
        console.log(`[Playwright] page.locator("${element}").innetText()`)
        return `Text of ${element}`
    }

    isVisible(element: string): boolean {
        console.log(`[Playwright] page.locator("${element}").isVisible()`)
        return true
    }
}