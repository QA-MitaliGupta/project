
21/feb/2026 saturday

Parallel & Cross-Browser Testing
 
We will:

    Create Playwright project

    Add parallel execution

    Add cross-browser config

    Run tests locally

    Generate HTML report

    Push to GitHub

    Add GitHub Actions (CI)
 
STEP 1 — Create Project in VS Code

    1. Open VS Code

        Click: File → Open Folder

        Create a new folder:

            prj

        Open it in VS Code.
 
        We are now inside our project folder

STEP 2 — Initialize Node Project

    Open Terminal inside VS Code:

        Terminal → New Terminal

    Run:

        npm init -y

    This creates:

        package.json        
 
STEP 3 — Install Playwright

    Run:

        npm i -D @playwright/test
 
    Then install browsers:

        npx playwright install
 
    Now Playwright is ready.        
 
STEP 4 — Create Folder Structure

    Inside your project create:

        prj/

        │

        ├── tests/

        ├── html/

        ├── playwright.config.js
 
    You can right-click in VS Code → New Folder / New File.

 
Binod Kumar Yadav (Guest) was invited to the meeting.

 
Parallel & Cross-Browser Testing
 
We will:

    Create Playwright project

    Add parallel execution

    Add cross-browser config

    Run tests locally

    Generate HTML report

    Push to GitHub

    Add GitHub Actions (CI)
 
STEP 1 — Create Project in VS Code

    1. Open VS Code

        Click: File → Open Folder

        Create a new folder:

            prj

        Open it in VS Code.
 
        We are now inside our project folder
 
STEP 2 — Initialize Node Project

    Open Terminal inside VS Code:

        Terminal → New Terminal

    Run:

        npm init -y

    This creates:

        package.json        
 
STEP 3 — Install Playwright

    Run:

        npm i -D @playwright/test
 
    Then install browsers:

        npx playwright install
 
    Now Playwright is ready.        
 
STEP 4 — Create Folder Structure

    Inside your project create:

        prj/

        │

        ├── tests/

        ├── html/

        ├── playwright.config.js
 
    You can right-click in VS Code → New Folder / New File.

 


STEP 5 — Add Sample HTML Files

    Inside html/ folder create:

        login.html
<!DOCTYPE html>
<html>
<head><title>Login</title></head>
<body>
<h1>Login</h1>
<input id="username" />
<input id="password" type="password" />
<button type="button" onclick="login()">Login</button>
<p id="message"></p>
<script>

                    function login() {

                        const u = document.getElementById('username').value;

                        const p = document.getElementById('password').value;
 
                        if (u === 'admin' && p === '1234') {

                            document.getElementById('message').innerText = 'Login successful';

                        } else {

                            document.getElementById('message').innerText = 'Login failed';

                        }

                    }
</script>
 
            </body>
</html>
 
        contact.html
<!DOCTYPE html>
<html>
<head><title>Contact Us</title></head>
<body>
<h1>Contact Form</h1>
<input id="name" placeholder="Name" />
<input id="email" placeholder="Email" />
<button onclick="submitForm()">Submit</button>
<p id="result"></p>
 
                <script>

                    function submitForm() {

                    const name = document.getElementById('name').value;

                    const email = document.getElementById('email').value;

                    document.getElementById('result').innerText =

                        name && email ? 'Submitted' : 'Fill all fields';

                    }
</script>
</body>
</html>

    Save both files.
 
    Create Test Files

        tests/login.spec.js

            const { test, expect } = require('@playwright/test');
 
            test('Login form validation', async ({ page }) => {

                await page.goto('/login.html');

                await page.fill('#username', 'admin');

                await page.fill('#password', '1234');

                //await page.click('text=Login');

                await page.evaluate(() => {

                    login(); // directly call the login function from within the page

                });

                // await page.waitForTimeout(2000);

                await expect(page.locator('#message')).toHaveText('Login successful');

            });
 
        tests/contact.spec.js

            const { test, expect } = require('@playwright/test');
 
            test('Contact form submission', async ({ page }) => {

                await page.goto('/contact.html');

                await page.fill('#name', 'John');

                await page.fill('#email', 'john@example.com');

                await page.click('text=Submit');

                await expect(page.locator('#result')).toHaveText('Submitted');

            });
 
 


 