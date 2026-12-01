let browser = "Chrome";

function checkBrowserVersion(callback)
 {
    setTimeout(() => {
        callback(browser);
    }, 2000);
}

function display(version) 
{
    console.log("Browser version using callback: " + version);
}

checkBrowserVersion(display);
