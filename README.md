## 📝 Descripción

**Conversor de Monedas** es una aplicación web moderna y **responsive** diseñada para realizar conversiones monetarias entre  **dólares estadounidenses (USD)** , **pesos uruguayos (UYU)** y  **pesos argentinos (ARS)** . La aplicación ofrece dos modos de funcionamiento para adaptarse a diversas necesidades: un modo **automático** que utiliza APIs para obtener tasas de cambio en tiempo real y un modo **manual** que permite a los usuarios establecer y guardar sus propias tasas personalizadas.

---

## 🚀 Características Principales

* **Modo Automático** : Obtiene tasas de cambio actualizadas en tiempo real de APIs externas.
* **Modo Manual** : Permite configurar y guardar tasas personalizadas en el **localStorage** del navegador.
* **Diseño Responsive** : Interfaz adaptada a distintos dispositivos, construida con  **Tailwind CSS** .
* **Interfaz Intuitiva** : Sistema de pestañas para alternar fácilmente entre modos de conversión.
* **Feedback Visual** : Incluye indicadores de estado de carga y mensajes de error para una mejor experiencia de usuario.
* **Funcionalidad Completa** : Conversión bidireccional, botón para limpiar campos y opción para resetear valores manuales y/o automaticos.
* **Arquitectura Modular** : Código organizado en módulos ES6 para mejor mantenibilidad y escalabilidad.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5** : Estructura semántica de la página.
* **CSS3** : Estilos con un enfoque moderno.
* **Tailwind CSS** para un desarrollo rápido y eficiente.
* **JavaScript (ES6+)** : Lógica del lado del cliente, manipulación del DOM, y manejo de peticiones a APIs.
* **Módulos ES6** : Arquitectura modular para mejor organización del códig
* **APIs Externas:**

  * **Bluelytics API** : Para obtener la cotización del peso argentino (ARS).
  * **DólarAPI** : Para la cotización del peso uruguayo (UYU).

---

## 📂 Estructura de Archivos

El repositorio sigue una estructura de directorios clara y organizada con arquitectura modular:

```
conversor-monedas/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js                 # Punto de entrada principal
│   ├── api-service.js         # Servicio para obtener tasas de APIs
│   ├── api-converter.js       # Módulo para conversión automática
│   ├── manual-converter.js    # Módulo para conversión manual
│   └── tab-manager.js         # Gestor de pestañas/UI
└── README.md
```

* `index.html`: Contiene el marcado principal de la aplicación.
* `css/style.css`: Archivo para estilos personalizados que complementan a Tailwind.
* `js/app.js`: Punto de entrada principal que inicializa todos los módulos.
* `js/api-service.js`: Servicio dedicado para obtener tasas de cambio desde APIs externas.
* `js/api-converter.js`: Módulo específico para el modo automático y la gestión de las APIs.
* `js/manual-converter.js`: Módulo para el modo manual, manejo de tasas personalizadas y persistencia en  **localStorage** .
* `js/tab-manager.js`: Gestor de la interfaz de pestañas y navegación.

## 🌐 APIs Utilizadas

Este proyecto se basa en las siguientes APIs públicas para obtener tasas de cambio en tiempo real:

| API                      | Descripción                                       | URL                                             |
| ------------------------ | -------------------------------------------------- | ----------------------------------------------- |
| **Bluelytics API** | Cotización del dólar blue y oficial en Argentina | `https://api.bluelytics.com.ar/v2/latest`     |
| **DólarAPI**      | Cotización del dólar en Uruguay                  | `https://uy.dolarapi.com/v1/cotizaciones/usd` |


---

## 🎨 Capturas de Pantalla

![Img](https://github.com/GianGougeon/Conversor-de-Monedas/blob/master/screenshots/img.png?raw=true)
![Img2](https://github.com/GianGougeon/Conversor-de-Monedas/blob/master/screenshots/img2.png?raw=true)

---

## ✅ Estado del Proyecto y Mejoras Futuras

El proyecto se encuentra  **completado y plenamente funcional** , con una arquitectura modular que facilita el mantenimiento y futuras expansiones.

### Mejoras Futuras Planificadas:

* **Soporte para más divisas** : Añadir la funcionalidad para convertir a otras monedas populares.
* **Gráficos de histórico** : Implementar visualizaciones de las tasas de cambio a lo largo del tiempo.
* **Modo oscuro** : Ofrecer una opción de interfaz con paleta de colores oscura.
* **Aplicación móvil nativa** : Desarrollar versiones para iOS y Android.
* **Selector de fecha histórica** : Permitir consultar tasas de cambio en fechas pasadas.

---

## 📋 Funcionalidades Técnicas

* **Arquitectura modular ES6** : Código organizado en módulos reutilizables.
* **Persistencia de datos** : Almacenamiento local de tasas personalizadas.
* **Manejo de errores** : Gestión robusta de errores en peticiones API.
* **Responsive design** : Interfaz adaptable a diferentes dispositivos.
* **Conversión bidireccional** : Conversión desde cualquier moneda a las demás.

La aplicación ahora sigue los principios de modularidad y separación de preocupaciones, haciendo el código más mantenible y escalable.

## 🌐 Acceso en línea

Puedes ver el proyecto funcionando en:

👉 [Conversor de Monedas en GitHub Pages](https://giangougeon.github.io/Conversor-de-Monedas/) 👈

---
