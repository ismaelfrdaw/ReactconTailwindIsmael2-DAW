# Práctica: Estilado de componentes React con Tailwind CSS
Ismael 2ºDAW

Este proyecto consiste en el desarrollo y estilado de un panel de usuario utilizando React y Tailwind CSS, enfocado en la reutilización de componentes, diseño responsive y coherencia visual.

## Decisiones de Diseño 
- **Estética (Ro/Ne/Bl)**: Se ha optado por una combinación de colores agresiva y profesional basada en Rojo (#DC2626), Negro (#000000) y Blanco (#FFFFFF).
- **Personalización**: Branding "Ismael 2ºDAW" 
- **Tailwind CSS v4**: Uso avanzado de clases v4 para efectos de desenfoque y animaciones.
- **Tipografía y Peso**: Se ha intensificado el grosor de las fuentes (`font-black`) y se han usado estilos uppercase e italic para un look más "brutalista" y deportivo.

## Componentes Reutilizables
- `Button.jsx`: Componente versátil con variantes `primary`, `secondary` y `danger`. Incluye micro-animaciones (`active:scale-95`).
- `UserCard.jsx`: Tarjeta adaptativa que utiliza Flexbox para cambiar de disposición vertical (móvil) a horizontal (desktop).
- `LoginForm.jsx`: Formulario con validación visual simulada y estilado enfocado en la experiencia de entrada de datos.
- `Navbar.jsx`: Barra de navegación fija con efecto de desenfoque de fondo (`backdrop-blur`).

## Características Especiales
- **Modo Oscuro**: Implementado de forma nativa en todos los componentes. El sistema detectará automáticamente la preferencia del usuario.
- **Transiciones**: Animaciones suaves en cambios de color y escalas para una respuesta táctil superior.
- **Totalmente Responsive**: Optimizaciones específicas para dispositivos móviles y escritorio.

---

## Prototipo de Figma
Puedes ver el diseño y prototipo de la aplicación en el siguiente enlace:
[Ver Prototipo en Figma](https://www.figma.com/proto/YVAAg9nXePP0AEITzGbvm2/Sin-t%C3%ADtulo?node-id=0-1&t=HcMZHIzwBryPntke-1)

---

## Cómo ejecutar el proyecto
1. Instala las dependencias: `npm install`
2. Ejecuta en modo desarrollo: `npm run dev`
3. Construye para producción: `npm run build`
