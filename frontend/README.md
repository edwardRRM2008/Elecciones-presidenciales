# Elecciones Peru 2026

Aplicacion web de simulacion electoral construida con React. Permite crear una cuenta con correo, registrar un DNI, emitir un voto simulado y consultar resultados en tiempo real.

## Arquitectura general

El proyecto es una SPA (Single Page Application), por lo que no tiene un backend propio ni un servidor Express.

### Frontend

- React se encarga de la interfaz.
- Vite ejecuta el entorno de desarrollo y genera el paquete de produccion.
- React Router controla las vistas `/`, `/votacion` y `/candidatosEstadistica`.
- Los estilos estan junto a sus componentes y paginas en archivos CSS.
- `IdiomaProvider` mantiene el idioma actual entre los componentes.
- `ResultadosProvider` escucha los votos de Firestore y comparte los resultados.

### Backend administrado

Firebase se consume directamente desde el navegador:

- Authentication crea cuentas, inicia sesion y cierra sesion.
- Firestore guarda los perfiles en `usuarios/{uid}`.
- Firestore guarda cada voto en `votos/{uid}`.
- `firestore.rules` limita las operaciones al usuario autenticado y evita votar dos veces.

La configuracion de Firebase esta en `src/firebase/config.js`. Los valores de una aplicacion web de Firebase pueden estar en el frontend; la proteccion real depende de Authentication y de las reglas de Firestore. Nunca se debe colocar una clave privada o una credencial de servidor en este proyecto.

## Flujo de registro y votacion

1. En `/`, `Home.jsx` muestra los formularios de inicio de sesion y registro.
2. El DNI se valida en la interfaz y nuevamente en `authService.js` antes de crear la cuenta. Debe tener exactamente ocho numeros.
3. Firebase Authentication crea el usuario con correo y contraseña.
4. Firestore crea `usuarios/{uid}` con `nombre`, `dni` y `haVotado: false`.
5. En `/votacion`, el usuario selecciona sus opciones. `guardarVoto` usa una transaccion para comprobar el perfil y evitar un segundo voto.
6. El voto se guarda en `votos/{uid}` y el perfil se actualiza con `haVotado: true`.
7. `/candidatosEstadistica` usa `onSnapshot` para actualizar los resultados cuando cambia Firestore.

### Coleccion `usuarios`

```
usuarios/{uid}
  nombre: string
  dni: string de exactamente 8 numeros
  haVotado: boolean
```

### Coleccion `votos`

```
votos/{uid}
  uid: string
  dni: string
  selecciones: object
  preferenciales: object
  fecha: timestamp
```

El identificador del documento de ambas colecciones es el UID de Firebase Auth. Esto permite que las reglas comprueben que cada usuario solo opere sobre su propio documento.

## Requisitos locales

- Node.js 20 o superior recomendado.
- Un proyecto de Firebase con Authentication por correo habilitado.
- Firestore creado en ese proyecto.
- Firebase CLI solo es necesaria para publicar las reglas.

## Instalacion y desarrollo

```bash
npm install
npm run dev
```

Vite mostrara la URL local, normalmente `http://localhost:5173`.

Comandos disponibles:

```bash
npm run lint       # Revisa errores de ESLint
npm run build      # Genera la carpeta dist
npm run preview    # Sirve localmente el build de produccion
```

## Firebase

1. Crea o selecciona el proyecto de Firebase indicado en `src/firebase/config.js`.
2. En Authentication, habilita el proveedor Email/Password.
3. Crea la base de datos de Firestore.
4. Publica las reglas desde la raiz del proyecto:

## Despliegue en Vercel

1. Sube el repositorio a GitHub, GitLab o Bitbucket.
2. En Vercel selecciona `Add New Project` e importa el repositorio.

## Seguridad y limites actuales

- Las reglas impiden crear perfiles con DNI que no tenga ocho numeros.
- Un voto solo puede crearlo el usuario autenticado que posee el perfil.
- Un perfil marcado como votado no puede volver a modificarse como pendiente.
- Los resultados requieren una sesion iniciada.
- Las credenciales de prueba y los datos de usuarios no deben subirse al repositorio.
- Este proyecto es una simulacion academica y no reemplaza un sistema electoral oficial.
