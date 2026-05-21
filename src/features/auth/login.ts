import { NativeStorageService } from '../../core/services/native-storage.service';

 

const storage = new NativeStorageService();

 

async function checkUserSession() {

  // La UI espera la respuesta asíncrona que viene desde el hardware del teléfono

  const token = await storage.get('auth_token');

  

  if (token) {

    console.log('Usuario autenticado, redirigiendo...');

    // Redirigir a la página principal de la app

  } else {

    console.log('Sesión limpia. Mostrar Login.');

  }

}