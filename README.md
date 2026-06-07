# Ecuador - La Tri Mobile App 🇪🇨⚽

Este es el repositorio de la aplicación móvil oficial de **"La Tri"**! Este proyecto es una aplicación desarrollada utilizando **React Native** y **Expo (SDK 54)**, diseñada con un estilo visual consistente basado en los colores oficiales de la Selección Ecuatoriana de Fútbol.


## Características del Proyecto

La aplicación cuenta con un flujo de navegación fluido que incluye las siguientes pantallas:

1. **Splash Screen (Pantalla de Carga):** - Muestra el logo oficial centrado de la Selección.
   - Fondo azul corporativo (`#003DA5`) con tipografía en amarillo oficial (`#FFCC00`).
   - Temporizador automático que redirige al Home después de 2.5 segundos sin intervención del usuario.
2. **Home Screen (Pantalla Principal):**
   - Encabezado personalizado con los colores del equipo.
   - Despliegue de datos clave: Confederación (CONMEBOL), Entrenador actual y Estadio local.
   - Botón interactivo estilizado para acceder a secciones detalladas.
3. **Detail Screen (Calendario de Partidos):**
   - Interfaz interactiva que lista cronológicamente los próximos encuentros de la selección (Amistosos y Fase de Grupos) con fechas, horas y estadios correspondientes.


## Tecnologías Utilizadas

- **Framework:** [React Native](https://reactnative.dev/)
- **Entorno de Desarrollo:** [Expo Go](https://expo.dev/) (SDK 54)
- **Navegación:** [@react-navigation/native](https://reactnavigation.org/) & `@react-navigation/native-stack`
- **Componentes Nativos:** `react-native-safe-area-context` para optimización de pantallas con notch.


## Instalación y Ejecución Local

Sigue estos pasos para clonar el repositorio y correr la aplicación en tu entorno local:

### 1. Clonar el repositorio
```bash
git clone [https://github.com/Santiago16Almeida/AppLaTri.git](https://github.com/Santiago16Almeida/AppLaTri.git)
cd AppLaTri