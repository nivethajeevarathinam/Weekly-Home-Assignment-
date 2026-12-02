import { chromium, webkit, test } from "@playwright/test"
test('Launch RedBus in Edge and Flipkart in Webkit', async () => {

    // Launch Edge Browser
    let edgeBrowser = await chromium.launch({
        headless: false,
        channel: "msedge"
    })

    let edgeContext = await edgeBrowser.newContext()

    let edgePage = await edgeContext.newPage()

    // Open RedBus
    await edgePage.goto('https://www.redbus.in')

    // Print RedBus Title and URL
    console.log("RedBus Title:", await edgePage.title())

    console.log("RedBus URL:", edgePage.url())

    await edgePage.waitForTimeout(3000)


    // Launch Webkit Browser
    let webkitBrowser = await webkit.launch({
        headless: false
    })

    let webkitContext = await webkitBrowser.newContext()

    let webkitPage = await webkitContext.newPage()

    // Open Flipkart
    await webkitPage.goto('https://www.flipkart.com')

    // Print Flipkart Title and URL
    console.log("Flipkart Title:", await webkitPage.title())

    console.log("Flipkart URL:", webkitPage.url())

    await webkitPage.waitForTimeout(3000)


    // Close browsers
    await edgeBrowser.close()

    await webkitBrowser.close()

})