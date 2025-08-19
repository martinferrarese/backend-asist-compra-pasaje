# Asistente de Compra de Pasajes - Backend

Backend para buscar los mejores precios de pasajes a Europa utilizando múltiples APIs de vuelos.

## 🚀 Tecnologías

- **NestJS** - Framework de Node.js para aplicaciones escalables
- **TypeScript** - Tipado estático para JavaScript
- **Jest** - Framework de pruebas
- **ESLint + Prettier** - Linting y formateo de código

## 📋 Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio:

```bash
git clone <tu-repositorio-url>
cd asist-compra-pasaje/backend
```

2. Instala las dependencias:

```bash
npm install
```

3. Configura las variables de entorno:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus API keys:

```env
SKYSCANNER_API_KEY=tu-skyscanner-api-key
AMADEUS_CLIENT_ID=tu-amadeus-client-id
AMADEUS_CLIENT_SECRET=tu-amadeus-client-secret
KIWI_API_KEY=tu-kiwi-api-key
```

## 🏃‍♂️ Ejecución

### Desarrollo

```bash
npm run start:dev
```

### Producción

```bash
npm run build
npm run start:prod
```

## 🧪 Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con cobertura
npm run test:cov

# Ejecutar pruebas e2e
npm run test:e2e
```

## 📁 Estructura del Proyecto

```
src/
├── config/           # Módulo de configuración
│   ├── config.module.ts
│   ├── config.service.ts
│   └── config.service.spec.ts
├── app.controller.ts
├── app.service.ts
├── app.module.ts
└── main.ts
```

## 🔧 Scripts Disponibles

- `npm run build` - Compilar el proyecto
- `npm run start` - Iniciar en modo producción
- `npm run start:dev` - Iniciar en modo desarrollo con hot reload
- `npm run start:debug` - Iniciar en modo debug
- `npm run lint` - Ejecutar ESLint
- `npm run format` - Formatear código con Prettier

## 📝 API Keys Requeridas

Para que la aplicación funcione correctamente, necesitas configurar las siguientes API keys:

- **Skyscanner**: Para búsquedas de vuelos
- **Amadeus**: Para información detallada de vuelos
- **Kiwi.com**: Para comparación de precios

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.
