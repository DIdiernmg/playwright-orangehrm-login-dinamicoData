import { test, expect } from '@playwright/test';

import { LoginPage } from '../orangePages/loginPage'
import fs from 'fs'; // Importa fs para leer archivos

// Leer el archivo JSON con los datos
const data = JSON.parse(fs.readFileSync('data.json', 'utf8'));

test.beforeEach(async ({ page }) => {

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
})

test ('loginHRMWithValidCredentials', async({page}) =>{
    const LoginTo = new LoginPage(page)
     // Usar las credenciales válidas desde el archivo JSON
    const { username, password } = data.validCredentials;
    await LoginTo.loginWithValidCredentials(username, password)

    
    // Verificar que la URL haya cambiado después del inicio de sesión exitoso
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index');
    
})