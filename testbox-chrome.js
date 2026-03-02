const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');

//Side bar URLs first_middle_last node in the tree
const Box_Url = 'https://10.50.1.35/admin/';
const Ac_Ub_Browse_Url = 'https://10.50.1.35/enterprise_cgi/admin/batches.cgi?show_user_based_codes=1';
const Server_Identification_Url = 'https://10.50.1.35/enterprise_cgi/admin/configtool/server_ident.cgi?tool=admin';

//function to bypass the 'advanced then proceed' options if present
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

//function to open flexIP in chrome
async function OpenBoxInChrome() {
    //create a new instance of the chrome browser
    const options = new chrome.Options()
      .addArguments('--ignore-certificate-errors');
    //building the driver
    let driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
    //Navigate to SolutionFlexIP homepage
    await driver.get(Box_Url);
    await bypassCertInterstitialIfPresent(driver);
    //creating async variables to find the username and password fields
    const username = await driver.findElement(By.name('UA_ACCOUNT_NAME'));
    const password = await driver.findElement(By.name('UA_ACCOUNT_PASSWORD'));


    //clearing the username and password fields
    await username.clear();
    await username.sendKeys('admin');
    await password.clear();
    await password.sendKeys('password');

    await driver.findElement(By.name('btn_login')).click();

    // force wait 2 seconds, otherwise the session proceeds too quickly and the page doesn't load
    await driver.sleep(2000);

    await driver.get(Server_Identification_Url);

    const additional_server_info = await driver.findElement(By.name('ID_SERVER_INFO'));
    await additional_server_info.clear();
    await additional_server_info.sendKeys('hey, I did this via script! again');
    await driver.sleep(2000);

    //save details
    await driver.findElement(By.name('btn_save')).click();
    await driver.sleep(2000);


    await driver.sleep(32000);
    await driver.findElement(By.name('d2')).click();

    await driver.sleep(3000);
    await driver.get(Server_Identification_Url);
    

    //quit the browser
    //await driver.quit();
}

OpenBoxInChrome();