import { Page } from 'playwright';

export class LoginPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // barra lateral dos asteriscos , baara espaciadora y enter  para crear anotaciones del metodo

    /**
     * 
     * @param username one word
     * @param password valid password
     */ 
  


    // Función para iniciar sesión con credenciales válidas
    async loginWithValidCredentials(username: string, password: string) {
        // Llenar el campo de usuario usando el selector por name
        await this.page.locator('input[name="username"]').fill(username);

        // Llenar el campo de contraseña usando el selector por name
        await this.page.locator('input[name="password"]').fill(password);

        // Hacer clic en el botón de inicio de sesión usando el selector por tipo de botón
        await this.page.locator('button[type="submit"]').click();
    }
}


