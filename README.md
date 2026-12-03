# Library Manager — Sistema de Gestión de Biblioteca

Aplicación web desarrollada con **Node.js, Express, EJS y MySQL**, que permite administrar un catálogo de libros mediante operaciones CRUD (crear, consultar, actualizar y eliminar).

## Descripción del proyecto

Library Manager es un proyecto académico individual desarrollado durante mi formación en la Licenciatura en Informática en **NovaUniversitas**.

Su objetivo es facilitar la administración de una biblioteca mediante una interfaz web que permite registrar libros, consultar su información, modificar registros y eliminar aquellos que ya no se necesitan.

El proyecto utiliza Express para gestionar las solicitudes HTTP, EJS para generar las vistas y Sequelize para comunicarse con una base de datos MySQL.

## Funcionalidades principales

- **Registro de libros:** permite agregar títulos, autores, años de publicación y géneros literarios.
- **Consulta de libros:** muestra los registros almacenados en una tabla organizada.
- **Edición:** permite modificar la información de un libro existente.
- **Eliminación:** permite borrar registros mediante una confirmación previa.
- **Validación de formularios:** comprueba los datos necesarios antes de registrar o actualizar libros.
- **Campo opcional de género:** permite registrar libros sin especificar un género.
- **Interfaz adaptable:** utiliza Bootstrap para organizar los elementos de la aplicación.
- **Persistencia de datos:** almacena los registros mediante MySQL y Sequelize.
- **Configuración segura:** utiliza variables de entorno para separar las credenciales del código.

## Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| Node.js | Entorno de ejecución del servidor |
| Express | Framework para la aplicación web |
| EJS | Motor de plantillas HTML |
| Bootstrap | Diseño y componentes visuales |
| MySQL | Base de datos relacional |
| Sequelize | ORM para gestionar los datos |
| mysql2 | Conexión entre Node.js y MySQL |
| dotenv | Configuración mediante variables de entorno |
| Nodemon | Reinicio automático durante el desarrollo |
| Morgan | Registro de solicitudes HTTP |

## Capturas de pantalla

### 1. Página principal

![Pantalla principal de Library Manager](./docs/Inicio.png)

La página principal muestra los libros registrados en la base de datos, incluyendo título, autor, año de publicación y género. También proporciona los botones para agregar, editar y eliminar registros.

### 2. Registro de libros

![Formulario para registrar libros](./docs/Agregar.png)

El formulario permite introducir la información necesaria para registrar un libro. Incluye campos obligatorios y un campo opcional para el género literario.

### 3. Edición de libros

![Formulario para editar libros](./docs/Editar.png)

El formulario de edición carga automáticamente los datos del libro seleccionado y permite modificar su información.

## Arquitectura del proyecto

Library Manager organiza sus componentes en diferentes carpetas para separar las responsabilidades de la aplicación.

| Carpeta | Descripción |
|---|---|
| `controllers/` | Controladores de las solicitudes |
| `db/` | Configuración de la conexión con MySQL |
| `models/` | Modelos de datos con Sequelize |
| `Routes/` | Definición de rutas HTTP |
| `services/` | Operaciones de consulta y modificación de registros |
| `static/` | Recursos y estilos estáticos |
| `views/` | Plantillas EJS |
| `docs/` | Capturas para la documentación |

El flujo principal de la aplicación es:

**Navegador → Express → Rutas → Servicios → Sequelize → MySQL**

## Instalación y ejecución

### Requisitos previos

- Node.js y npm.
- MySQL instalado y en ejecución.
- Un navegador web.
- Visual Studio Code u otro editor de código.

### 1. Clonar el repositorio

Clonar el proyecto desde GitHub y acceder a la carpeta descargada.

### 2. Instalar las dependencias

Ejecutar desde la carpeta principal:

`npm install`

### 3. Preparar la base de datos

Iniciar MySQL y crear una base de datos llamada `biblioteca` si todavía no existe.

```sql
CREATE DATABASE IF NOT EXISTS biblioteca;
```

La aplicación utiliza Sequelize para sincronizar los modelos registrados con la base de datos. Es necesario contar con un usuario de MySQL que tenga permisos sobre `biblioteca`.

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la carpeta principal del proyecto:

```dotenv
DB_HOST=localhost
DB_NAME=biblioteca
DB_USER=TU_USUARIO_MYSQL
DB_PASSWORD=TU_CONTRASEÑA
```

Sustituir los valores de ejemplo por las credenciales correspondientes a la instalación local de MySQL.

**Importante:** no publicar el archivo `.env` ni compartir contraseñas reales. Este archivo está excluido mediante `.gitignore`.


### Configurar la clave pública RSA de MySQL

La aplicación utiliza la autenticación `caching_sha2_password`
de MySQL mediante una clave pública RSA del servidor.

Para configurar la conexión local:

1. Acceder a MySQL desde la computadora donde está instalado:

   mysql -u root -p

2. Ejecutar la siguiente consulta:

   SHOW STATUS LIKE 'Caching_sha2_password_rsa_public_key';

3. Copiar el bloque completo de la clave pública, desde
   `-----BEGIN PUBLIC KEY-----` hasta
   `-----END PUBLIC KEY-----`.

4. Crear un archivo llamado `mysql-server-public.pem`
   en la carpeta principal del proyecto.

5. Pegar la clave pública y guardar el archivo.

El archivo `mysql-server-public.pem` está excluido mediante
`.gitignore`, ya que corresponde a la configuración del
servidor MySQL local.

No deben copiarse claves privadas ni contraseñas al repositorio.

Nota: este mecanismo protege la contraseña durante la
autenticación, pero no sustituye una conexión TLS para
cifrar toda la comunicación cuando se despliega en red.

### 5. Iniciar el servidor

Ejecutar:

`npm run dev`

El servidor se iniciará en:

`http://localhost:3000`

### 6. Abrir la aplicación

Desde el navegador, acceder a:

`http://localhost:3000/libros`

La página mostrará los registros existentes y las opciones para administrar los libros.

## Operaciones CRUD

| Operación | Descripción |
|---|---|
| CREATE | Registrar un nuevo libro |
| READ | Consultar los libros almacenados |
| UPDATE | Modificar la información de un libro |
| DELETE | Eliminar un libro existente |

Las cuatro operaciones fueron probadas mediante la aplicación web y una base de datos MySQL local.

## Seguridad y buenas prácticas

- Las credenciales se cargan mediante variables de entorno.
- El archivo `.env` se excluye del control de versiones.
- Las consultas a la base de datos se realizan con Sequelize.
- Los formularios incluyen validaciones de campos.
- La eliminación de libros solicita confirmación al usuario.

El proyecto está configurado principalmente para ejecutarse en un entorno de desarrollo local. Para publicarlo como servicio en internet sería necesario añadir medidas de seguridad y configurar una base de datos accesible desde el servidor.

## Aprendizajes obtenidos

El desarrollo y mejora de Library Manager permitió fortalecer conocimientos en:

- Desarrollo de aplicaciones web con Express.
- Diseño de interfaces mediante EJS y Bootstrap.
- Implementación de operaciones CRUD.
- Modelado y administración de bases de datos relacionales.
- Integración de MySQL con Sequelize.
- Organización del código mediante rutas, modelos, servicios y controladores.
- Validación de formularios y manejo de errores.
- Gestión de credenciales mediante variables de entorno.
- Depuración y pruebas funcionales.

## Autoría

**Desarrollado por:** Karen Coronel

**Tipo de proyecto:** Académico individual

**Institución:** NovaUniversitas

**GitHub:** https://github.com/karenCoronel
