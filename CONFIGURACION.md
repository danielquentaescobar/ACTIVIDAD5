# 🔧 Configuración y Ejemplos - Visor de Clima

## 📝 Configuración de API Key

### Paso 1: Obtener API Key de OpenWeatherMap

1. Ve a [OpenWeatherMap](https://openweathermap.org/api)
2. Haz clic en "Sign Up" para crear una cuenta
3. Una vez registrado, ve a "My API Keys" en tu perfil
4. Copia tu API Key (algo como: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Paso 2: Configurar la API Key en el proyecto

Edita estos archivos y reemplaza `TU_API_KEY_AQUI`:

**src/environments/environment.ts:**
```typescript
export const environment = {
  production: false,
  openWeatherMapApiKey: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6' // Tu API Key real aquí
};
```

**src/environments/environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  openWeatherMapApiKey: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6' // Tu API Key real aquí
};
```

## 🎯 Ejemplos de Uso

### Ciudades que funcionan bien:

```
Madrid
Barcelona  
Buenos Aires
Ciudad de México
Bogotá
Lima
Santiago
Caracas
Montevideo
Asunción
La Paz
Quito
San José
Panamá
Managua
Tegucigalpa
San Salvador
Guatemala
México DF
Guadalajara
```

### Formatos aceptados:

- **Por ciudad**: `Madrid`
- **Ciudad, País**: `Madrid, ES`
- **Con espacios**: `Buenos Aires`
- **Con acentos**: `México`

## 📊 Ejemplo de Respuesta de la API

```json
{
  "coord": {
    "lon": -3.7026,
    "lat": 40.4165
  },
  "weather": [
    {
      "id": 800,
      "main": "Clear",
      "description": "cielo claro",
      "icon": "01d"
    }
  ],
  "base": "stations",
  "main": {
    "temp": 22.5,
    "feels_like": 23.1,
    "temp_min": 20.2,
    "temp_max": 24.8,
    "pressure": 1013,
    "humidity": 65
  },
  "visibility": 10000,
  "wind": {
    "speed": 2.57,
    "deg": 270
  },
  "clouds": {
    "all": 0
  },
  "dt": 1693564800,
  "sys": {
    "type": 1,
    "id": 6398,
    "country": "ES",
    "sunrise": 1693546680,
    "sunset": 1693595840
  },
  "timezone": 7200,
  "id": 3117735,
  "name": "Madrid",
  "cod": 200
}
```

## 🐛 Solución de Problemas Comunes

### Error: "Error de autenticación"
- **Causa**: API Key inválida o no configurada
- **Solución**: Verifica que la API Key esté correctamente copiada en `environment.ts`

### Error: "Ciudad no encontrada"
- **Causa**: Nombre de ciudad incorrecto o no existe en la base de datos
- **Solución**: 
  - Verifica la ortografía
  - Prueba con el nombre en inglés
  - Incluye el código del país: `Madrid, ES`

### Error: "Too Many Requests"
- **Causa**: Has excedido el límite de 1000 llamadas por día (plan gratuito)
- **Solución**: 
  - Espera hasta el día siguiente
  - Considera upgrading a un plan pagado

### La aplicación no carga
- **Causa**: Dependencias no instaladas o puerto ocupado
- **Solución**:
  ```bash
  npm install
  ionic serve --port 8101  # Usar puerto diferente
  ```

## 🔄 Comandos Útiles

### Desarrollo
```bash
ionic serve                    # Ejecutar en modo desarrollo
ionic serve --lab            # Ver en múltiples dispositivos
ionic serve --external       # Acceso desde red local
```

### Build
```bash
ionic build                   # Build para producción
ionic build --prod           # Build optimizado
```

### Testing
```bash
ng test                       # Ejecutar tests unitarios
ng e2e                        # Ejecutar tests end-to-end
```

### Dispositivos Móviles
```bash
# Android
ionic capacitor add android
ionic capacitor run android
ionic capacitor build android

# iOS
ionic capacitor add ios
ionic capacitor run ios
ionic capacitor build ios
```

## 📱 Personalización

### Cambiar colores del tema

Edita `src/theme/variables.scss`:

```scss
:root {
  --ion-color-primary: #3880ff;
  --ion-color-secondary: #3dc2ff;
  --ion-color-tertiary: #5260ff;
  --ion-color-success: #2dd36f;
  --ion-color-warning: #ffc409;
  --ion-color-danger: #eb445a;
}
```

### Agregar más datos del clima

En `WeatherService`, puedes agregar más campos:

```typescript
export interface WeatherData {
  // ... campos existentes
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  visibility: number;
}
```

## 🌍 Soporte para Múltiples Idiomas

La API ya está configurada para español (`lang=es`), pero puedes cambiarla:

```typescript
// En weather.service.ts
const url = `${this.baseUrl}?q=${city}&appid=${this.apiKey}&units=metric&lang=en`; // Inglés
```

Idiomas soportados: `es`, `en`, `fr`, `de`, `pt`, `it`, `ru`, `ja`, `zh_cn`, etc.

## 📈 Mejoras Sugeridas

1. **Geolocalización**: Detectar ubicación actual del usuario
2. **Favoritos**: Guardar ciudades favoritas en localStorage
3. **Pronóstico extendido**: Usar la API de 5 días
4. **Notificaciones**: Alertas de cambios de clima
5. **Mapas**: Integrar con mapas para mostrar ubicación
6. **Themes**: Cambiar colores según el clima
7. **Offline**: Cache de datos para uso sin conexión

## 📚 Recursos Adicionales

- [Documentación de Ionic](https://ionicframework.com/docs)
- [Documentación de Angular](https://angular.dev)
- [OpenWeatherMap API Docs](https://openweathermap.org/api)
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Ionic Icons](https://ionic.io/ionicons)
