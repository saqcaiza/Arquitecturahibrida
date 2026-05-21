import { Preferences } from '@capacitor/preferences';

import { IStorageService } from './storage.interface';

 

export class NativeStorageService implements IStorageService {

  

  // Guarda un dato viajando por el puente hacia el almacenamiento nativo (SharedPreferences / KeyChain)

  async set(key: string, value: string): Promise<void> {

    try {

      await Preferences.set({ key, value });

    } catch (error) {

      console.error('Error en el puente nativo al guardar:', error);

      throw error;

    }

  }

 

  // Recupera el dato desde el hardware

  async get(key: string): Promise<string | null> {

    try {

      const { value } = await Preferences.get({ key });

      return value;

    } catch (error) {

      console.error('Error en el puente nativo al leer:', error);

      return null;

    }

  }

 

  // Elimina el registro

  async remove(key: string): Promise<void> {

    await Preferences.remove({ key });

  }

}