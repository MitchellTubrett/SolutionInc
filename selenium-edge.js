const { Builder, By, until } = require('selenium-webdriver');

const boxUrl = 'https://10.50.1.35/admin/';

async function bypassCertInterstitialIfPresent(driver, timeoutMs = 3000) {
  try {
    const detailsBtn = await driver.wait(
      until.elementLocated(By.id('details-button')),
      timeoutMs
    );
    await driver.wait(until.elementIsVisible(detailsBtn), timeoutMs);
    await detailsBtn.click();

    const proceedLink = await driver.wait(
      until.elementLocated(By.id('proceed-link')),
      timeoutMs
    );
    await driver.wait(until.elementIsVisible(proceedLink), timeoutMs);
    await proceedLink.click();

    return true;
  } catch (err) {
    if (err && (err.name === 'TimeoutError' || err.name === 'NoSuchElementError')) {
      return false;
    }
    return false;
  }
}

// function to open Google in Microsoft Edge
async function OpenGoogleInEdge() {
    // create a new instance of the Edge browser
    let driver = await new Builder().forBrowser('MicrosoftEdge').build();
    // Navigate to Google's homepage
    await driver.get(boxUrl);
    await bypassCertInterstitialIfPresent(driver);
    // wait for 10 seconds
    await driver.sleep(3000);
    // quit the browser
    await driver.quit();
}

OpenGoogleInEdge();