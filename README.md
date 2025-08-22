# 🌤️ Visor de Clima por Ciudad

Aplicación móvil híbrida desarrollada con **Ionic 7** y **Angular 18** que permite consultar el clima actual de cualquier ciudad del mundo utilizando la API de OpenWeatherMap.

## 📱 Características

- ✅ Búsqueda de clima por nombre de ciudad
- ✅ Visualización de temperatura actual y sensación térmica
- ✅ Descripción del estado del clima
- ✅ Iconos representativos del clima
- ✅ Información de humedad
- ✅ Manejo robusto de errores (401, 404, 429)
- ✅ Interfaz responsive para móviles y desktop

## ⚠️ **SOLUCIÓN RÁPIDA - Error 401 (Unauthorized)**

Si ves este error en la consola:
```
GET https://api.openweathermap.org/data/2.5/weather?q=ciudad&appid=xxxxx 401 (Unauthorized)
```

**🔧 Pasos para solucionarlo:**

### 1. **Obtener API Key Válida**
1. Ve a [OpenWeatherMap](https://openweathermap.org/api)
2. Regístrate gratis si no tienes cuenta
3. Ve a **"My API Keys"** en tu perfil
4. Copia tu API Key

### 2. **Configurar API Key**
Edita `src/environments/environment.ts` y reemplaza:

```typescript
export const environment = {
  production: false,
  openWeatherMapApiKey: 'TU_API_KEY_REAL_AQUI' // ⚠️ Reemplaza con tu API Key
};
```

### 3. **⏰ Esperar Activación**
**¡IMPORTANTE!** Las API Keys nuevas tardan **hasta 2 horas** en activarse.

### 4. **Reiniciar el Servidor**
```bash
# Detener servidor actual (Ctrl+C)
# Reiniciar
ionic serve
```

## 📱 **Nueva Interfaz Móvil**

La aplicación ahora cuenta con una **interfaz móvil completa** con:

### 🎯 **Tabs de Navegación**
- **🌤️ Clima**: Búsqueda y visualización del clima
- **❤️ Favoritos**: Ciudades guardadas (funcionalidad demo)
- **⚙️ Ajustes**: Configuración y cambio de tema

### 🎨 **Sistema de Temas**
- **🌞 Tema Claro**: Fondo blanco minimalista
- **🌙 Tema Oscuro**: Fondo negro elegante
- **🔄 Toggle**: Cambio instantáneo en Ajustes
- **💾 Persistencia**: El tema se guarda automáticamente

### 📱 **Diseño Móvil**
- **Header**: Título con iconos en cada página
- **Footer**: Tab bar con iconos y etiquetas
- **Cards**: Diseño minimalista con bordes suaves
- **Responsive**: Optimizado para móviles y tablets

### ❤️ **Sistema de Favoritos**
- **➕ Agregar**: Botón de corazón en resultados de clima
- **📋 Gestionar**: Lista completa en la pestaña Favoritos
- **📊 Detalles**: Temperatura y descripción guardadas
- **🕐 Historial**: Fecha y hora de cuando se agregó
- **🗑️ Eliminar**: Individual o limpiar todos
- ✅ Manejo de errores (ciudad no encontrada, problemas de conexión)
- ✅ Interfaz responsive adaptada para dispositivos móviles
- ✅ Soporte para múltiples idiomas (español)

## 🛠️ Tecnologías Utilizadas

- **Ionic 7** - Framework para aplicaciones móviles híbridas
- **Angular 18** - Framework de desarrollo web
- **TypeScript** - Lenguaje de programación
- **Capacitor** - Para funcionalidades nativas
- **OpenWeatherMap API** - Servicio de datos meteorológicos

## 📋 Prerrequisitos

Antes de ejecutar la aplicación, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) (versión 16 o superior)
- [npm](https://www.npmjs.com/) (incluido con Node.js)
- [Ionic CLI](https://ionicframework.com/docs/cli) 

```bash
npm install -g @ionic/cli
```

## 🔧 Configuración

### 1. Obtener API Key de OpenWeatherMap

1. Visita [OpenWeatherMap](https://openweathermap.org/api)
2. Crea una cuenta gratuita
3. Ve a tu perfil y obtén tu API Key
4. La API Key gratuita incluye 1,000 llamadas por día

### 2. Configurar la API Key

Edita los siguientes archivos y reemplaza `TU_API_KEY_AQUI` con tu API Key real:

**src/environments/environment.ts:**
```typescript
export const environment = {
  production: false,
  openWeatherMapApiKey: 'tu_api_key_real_aqui'
};
```

**src/environments/environment.prod.ts:**
```typescript
export const environment = {
  production: true,
  openWeatherMapApiKey: 'tu_api_key_real_aqui'
};
```

## 🚀 Instalación y Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Ejecutar en el navegador (desarrollo)
```bash
ionic serve
```
La aplicación se abrirá automáticamente en `http://localhost:8100`

### 3. Ejecutar en dispositivo móvil (opcional)

#### Para Android:
```bash
# Agregar plataforma Android
ionic capacitor add android

# Compilar y sincronizar
ionic capacitor build android

# Abrir en Android Studio
ionic capacitor open android
```

#### Para iOS:
```bash
# Agregar plataforma iOS
ionic capacitor add ios

# Compilar y sincronizar  
ionic capacitor build ios

# Abrir en Xcode
ionic capacitor open ios
```

## 📖 Uso de la Aplicación

1. **Abrir la aplicación** en tu navegador o dispositivo
2. **Escribir el nombre de una ciudad** en el campo de texto (ej: "Madrid", "Buenos Aires", "Ciudad de México")
3. **Presionar el botón "Buscar Clima"** o pulsar Enter
4. **Ver los resultados** que incluyen:
   - Temperatura actual
   - Sensación térmica
   - Descripción del clima
   - Humedad
   - Icono representativo

## 🔍 Manejo de Errores

La aplicación maneja los siguientes casos de error:

- **Ciudad no encontrada (404)**: Muestra mensaje específico
- **Error de autenticación (401)**: Indica problema con la API Key
- **Errores de conexión**: Mensaje genérico de error
- **Campo vacío**: Validación antes de hacer la búsqueda

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── home/                 # Página principal
│   │   ├── home.page.html    # Template
│   │   ├── home.page.scss    # Estilos
│   │   └── home.page.ts      # Lógica del componente
│   ├── services/             # Servicios
│   │   └── weather.service.ts # Servicio para API del clima
│   └── ...
├── environments/             # Configuración de entornos
│   ├── environment.ts        # Desarrollo
│   └── environment.prod.ts   # Producción
└── ...
```

## 🧪 Casos de Prueba

### Casos de Éxito:
- ✅ Buscar "Madrid" → Muestra clima de Madrid, España
- ✅ Buscar "Tokyo" → Muestra clima de Tokio, Japón
- ✅ Buscar "New York" → Muestra clima de Nueva York, EE.UU.

### Casos de Error:
- ❌ Buscar "XYZ123" → Muestra "Ciudad no encontrada"
- ❌ API Key inválida → Muestra "Error de autenticación"
- ❌ Campo vacío → Muestra "Por favor ingresa el nombre de una ciudad"

## 🔗 API Utilizada

**OpenWeatherMap Current Weather API**
- **Endpoint**: `https://api.openweathermap.org/data/2.5/weather`
- **Parámetros**:
  - `q`: Nombre de la ciudad
  - `appid`: API Key
  - `units`: metric (para Celsius)
  - `lang`: es (español)

**Ejemplo de respuesta:**
```json
{
  "name": "Madrid",
  "main": {
    "temp": 22.5,
    "feels_like": 23.1,
    "humidity": 65
  },
  "weather": [
    {
      "main": "Clear",
      "description": "cielo claro",
      "icon": "01d"
    }
  ],
  "sys": {
    "country": "ES"
  }
}
```

## 🚀 Despliegue

### Para web:
```bash
ionic build --prod
# Los archivos estarán en la carpeta 'www'
```

### Para tiendas de aplicaciones:
1. Seguir la [documentación oficial de Ionic](https://ionicframework.com/docs/deployment/app-store)
2. Compilar para la plataforma específica
3. Seguir los procesos de cada tienda (Google Play Store, Apple App Store)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una branch para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la branch (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ve el archivo [LICENSE](LICENSE) para más detalles.

## ✨ Autor

**Tu Nombre** - Actividad 5 - Desarrollo de Aplicaciones Móviles

---

### 🎯 Objetivos Cumplidos

- [x] **Consumo de API externa**: ✅ Conexión exitosa con OpenWeatherMap API
- [x] **Petición HTTP**: ✅ Implementada con HttpClient de Angular
- [x] **Manejo de JSON**: ✅ Tipado con interfaces TypeScript
- [x] **Visualización de datos**: ✅ UI responsiva con Ionic components
- [x] **Manejo de errores**: ✅ Múltiples casos de error manejados
- [x] **Aplicación móvil híbrida**: ✅ Ionic + Angular + Capacitor

### 📝 Notas Adicionales

- La API Key de OpenWeatherMap debe ser válida para el funcionamiento
- La aplicación funciona tanto en navegador como en dispositivos móviles
- El diseño es responsive y se adapta a diferentes tamaños de pantalla
- Los textos están en español para mejor experiencia de usuario
