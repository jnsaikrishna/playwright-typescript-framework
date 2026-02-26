import {test, expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import loginData from '../test-data/loginData.json';
test("Verify user can login to sauce demo", async ({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(loginData.validuser.username, loginData.validuser.password);    
    await expect(page).toHaveURL(/inventory/);

    });