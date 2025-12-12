# PokeFusion

PokeFusion es una aplicación web desarrollada en **Angular 20** y desplegada en **Firebase Hosting**, que permite a los usuarios **comparar Pokémon**, **fusionar tres Pokémon aleatorios** y **guardar sus fusiones favoritas** mediante Local Storage. Ideal para entrenadores que quieren explorar combinaciones y estadísticas de manera interactiva.

---

# Checklist de auditoría

## 🔹 Reto elegido y alcance

- **Reto:** Crear una Pokedex interactiva con funcionalidad de fusión de Pokémon y almacenamiento de favoritos.
- **Alcance:** 
  - Búsqueda de Pokémon por nombre.
  - Fusión de 3 Pokémon aleatorios (nombre, tipos, stats y movimientos).
  - Guardado de fusiones en Local Storage.
- **Supuestos:**
  - Los usuarios tienen conexión a Internet para consumir la PokeAPI.
  - Solo se manejan los datos principales de Pokémon (sprites, tipos, stats y movimientos).

---

## 🔹 Arquitectura y dependencias

- **Arquitectura:** SPA con Angular 20, servicios separados para PokeAPI y favoritos, componentes independientes.
- **Dependencias principales:**
  - Angular 20
  - Bootstrap 5 (estilos)
  - RxJS (forkJoin, observables)
  - Firebase Hosting
- **Módulos y servicios:**
  - `AppModule` → raíz, importa componentes principales.
  - `PokemonService` → manejo de API Pokémon.
  - `FavoritesService` → gestión de Local Storage.
- **Rutas:** No se utiliza routing complejo; toda la app funciona en una sola página con componentes independientes.

---

## 🔹 Modelo de datos

```ts
export interface PokemonModel {
  id: number;
  name: string;
  sprites: { front_default: string };
  types: { type: { name: string } }[];
  stats: { stat: { name: string }, base_stat: number }[];
  moves: { move: { name: string } }[];
}

export interface FusionPokemonModel {
  name: string;
  types: string[];
  stats: { [key: string]: number };
}
```

- **Colecciones:** Local Storage fusionFavorites.

- **Índices y reglas:** N/A (uso local).

- **Validaciones:** Control de duplicados y filtrado de tipos/stats.

---

## 🔹 Estado y navegación

- **Estado:** Componente principal mantiene estado de:

  - Pokémon seleccionados

  - Fusión generada

  - Lista de favoritos

- **Navegación:** SPA sin rutas externas.

- **Lazy-loading:** No aplica actualmente, pero componentes independientes permiten futura separación por módulos.

---

## 🔹 Decisiones técnicas

- Uso de forkJoin para obtener 3 Pokémon simultáneamente y luego fusionarlos.

- Local Storage para persistencia simple sin necesidad de backend.

- Bootstrap para diseño rápido y responsivo.

- Uso de Angular 20 Hydration para posible SSR futuro.

- Separación de servicios (API y favoritos) para escalabilidad.

---

## 🔹 Escalabilidad y mantenimiento

- Separación de componentes y servicios permite:

  - Agregar nuevas funcionalidades (p.ej., historial de fusiones, rutas de usuario).

  - Migrar a backend real para almacenamiento de favoritos.

  - Implementar Lazy Loading por módulos para mejorar tiempo de carga.

  - Código modular facilita tests unitarios y mantenimiento.

---

## 🔹 Seguridad y validaciones

- Validación de inputs en búsquedas y selección de Pokémon.

- Local Storage no contiene datos sensibles; no se manejan secretos.

- Futuras reglas de Firebase podrían proteger rutas y almacenamiento si se migra a backend.

- Sanitización mínima para evitar inyección de HTML en nombres.

---

## 🔹 Rendimiento

- Uso de forkJoin para reducir llamadas consecutivas a la API.

- Cache de resultados en memoria local mientras se genera la fusión.

- Posible paginación o virtual scroll en la lista de sugerencias de Pokémon.

---

## 🔹 Accesibilidad

- Componentes accesibles con teclado (inputs y botones).

- Labels claros para inputs de búsqueda.

- Contraste suficiente con Bootstrap y clases de texto.

- Focus automático en input de búsqueda al cargar componente.

---

## 🔹 Uso de IA

- Actualmente no se utiliza IA en la aplicación.

- Futuro uso posible: generar nombres de fusiones más “creativos” con LLM.

- Riesgos: incoherencia en nombres, necesidad de sanitizar resultados antes de mostrar.

---

## 🔹 Limitaciones y siguientes pasos

- Limita a 3 Pokémon aleatorios por fusión.

- Solo 1–2 movimientos por Pokémon fusionado.

- Futuro:

  - Implementar backend con Firebase Firestore para favoritos persistentes.

  - Comparador de Pokémon más avanzado con estadísticas visuales.

  - Exportar fusiones en PDF o compartir en redes sociales.

**Desarrollado por: Axel Rubén Palacios García**

**Tecnologías: Angular 20, Firebase Hosting, Bootstrap 5**

---

# 🚀 Instalación, ejecución y despliegue

## **1️⃣ Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/PokeFusion.git
cd PokeFusion
```

---

## **2️⃣ Instalar dependencias**

```bash
npm install
```

---

## **3️⃣ Ejecutar en desarrollo**

```bash
ng serve
```
- Abre tu navegador en: http://localhost:4200

---

## **4️⃣ Generar build para producción**
```bash
ng build --configuration production
```
- Esto genera los archivos en: dist/PokeFusion/browser

---

## **5️⃣ Desplegar en Firebase Hosting**
```bash
firebase deploy
```
- Asegúrate de que firebase.json apunte a la carpeta correcta:
```json
{
  "hosting": {
    "public": "dist/PokeFusion/browser",
    "ignore": ["firebase.json", "**/.*", "**/node_modules/**"]
  }
}
```

---

# 🏗️ Arquitectura y estructura

- **SPA con Angular 20** y Hydration (SSR opcional).
- **Componentes principales:**
  - AppComponent → raíz.
  - PokemonSearchComponent → búsqueda por nombre y sugerencias.
  - PokemonFusionComponent → generación de fusiones y visualización.
  - FavoritesComponent → lista de fusiones guardadas.
- **Servicios:**
  - PokemonService → consumo de PokeAPI.
  - FavoritesService → manejo de Local Storage.
- Estructura de carpetas:
```cpp
src/
 ├─ app/
 │   ├─ components/
 │   ├─ services/
 │   ├─ models/
 │   └─ app.module.ts
 ├─ assets/
 │   └─ favicon.png
 └─ index.html
```

---

# 🔒 Reglas de seguridad (Firebase)

**Firestore (si se migrara a backend)**

firestore.rules:
```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Solo lectura y escritura de favoritos por usuario autenticado
    match /favorites/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Realtime Database (si se migrara)**

database.rules.json:
```json
{
  "rules": {
    "favorites": {
      "$userId": {
        ".read": "auth != null && auth.uid === $userId",
        ".write": "auth != null && auth.uid === $userId"
      }
    }
  }
}
```

⚠️ Actualmente la app usa Local Storage, por lo que estas reglas son solo para futuro despliegue con backend.

---

# 🤖 Uso de IA

- **Partes donde se apoyó la IA:**  
  - Generación de descripciones y redacción profesional del README.  
  - Sugerencias de arquitectura, estructura de carpetas y flujo de datos.  
  - Ideas de funcionalidades extra, como comparador y manejo de favoritos.  
  - **Herramientas utilizadas:** únicamente **ChatGPT 5** y **GitHub Copilot**.

- **Sugerencias aceptadas vs reescritas:**  
  - Aceptadas: estructura general de README, bullets de arquitectura, pasos de instalación y despliegue.  
  - Reescritas: ejemplos de código, nombres de variables y adaptaciones a Angular 20 y Firebase Hosting.

- **Riesgos detectados y mitigación:**  
  - **Performance:** IA propone demasiados detalles innecesarios → se filtró solo lo relevante.  
  - **Seguridad:** recomendaciones de backend genéricas → se adaptaron reglas concretas para Firebase.  
  - **Sesgos:** los prompts pueden generar nombres o ideas poco realistas → se ajustaron manualmente.

- **Resumen de prompts / enfoque:**  
  - Preguntas orientadas a: “Escribe un README profesional para un proyecto Angular 20 + Firebase que incluya arquitectura, modelo de datos, seguridad y despliegue.”  
  - Se pidió que resuma pasos técnicos y mejores prácticas, sin logs completos de conversación.

- **Lecciones aprendidas:**  
  - La IA acelera redacción y estructura de documentación.  
  - Siempre se requiere revisión y adaptación al contexto técnico real.  

- **Siguientes mejoras:**  
  - Automatizar generación de secciones de README con IA como plantilla base.  
  - Integrar recomendaciones de accesibilidad y performance directamente en el código.
