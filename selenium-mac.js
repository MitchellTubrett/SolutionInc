// Import the builder class from selenium-webdriver
const { Builder } = require('selenium-webdriver');
//NOT FUNCTIONAL YET
//function to open google in Safari


async function OpenGoogleInSafari() {
    //create a new instance of the Safari browser
    let driver = await new Builder().forBrowser('Safari').build();
    //Navigate to googles homepage
    await driver.get('https://www.google.com');
    //wait for 3 seconds
    await driver.sleep(10000);
    //quit the browser
    await driver.quit();
}

OpenGoogleInSafari()