# 📚 Apuntes de Angular - Guía de Estudio

## 📍 1. Rutas y Navegación en Angular

### ¿Qué es el Router?
El **Router** de Angular permite navegar entre diferentes vistas/páginas sin recargar toda la aplicación (SPA - Single Page Application).

```typescript
// app.routes.ts - Aquí definimos las rutas
export const routes: Routes = [
    { path: '', component: InicioComponent },           // Ruta raíz
    { path: 'menu', component: MenuComponent },         // /menu
    { path: 'elementos', component: ElementosComponent }, // /elementos
    { path: '**', component: Error404Component }        // Cualquier otra ruta
];
```

### Componentes Importantes del Router

| Elemento | ¿Qué hace? |
|----------|------------|
| `<router-outlet>` | Marcador donde se cargan los componentes según la ruta |
| `routerLink` | Directiva para crear enlaces de navegación |
| `routerLinkActive` | Agrega una clase CSS al enlace activo |
| `Router` | Servicio para navegar programáticamente |

### Ejemplo de Navegación en HTML
```html
<nav>
    <a routerLink="/" routerLinkActive="active">Inicio</a>
    <a routerLink="/menu" routerLinkActive="active">Menú</a>
    <a routerLink="/elementos" routerLinkActive="active">Elementos</a>
</nav>

<!-- Aquí se cargan los componentes -->
<router-outlet></router-outlet>
```

---

## 🍞 2. Breadcrumbs (Migas de Pan)

### ¿Qué son?
Los **breadcrumbs** son indicadores de navegación que muestran la ruta actual del usuario en la aplicación.

```
Inicio > Productos > Electrónicos > Laptops
```

### ¿Para qué sirven?
- ✅ Muestran al usuario dónde está
- ✅ Permiten regresar a secciones anteriores fácilmente
- ✅ Mejoran la experiencia de usuario (UX)

### Cómo se Construyen
Se obtienen los **segmentos de la URL** y se transforman en enlaces:

```typescript
// URL: /elementos/menu/breadcrum
// Segmentos: ['elementos', 'menu', 'breadcrum']

// Se crea un array de breadcrumbs:
const breadcrumbs = [
    { label: 'Inicio', url: '/' },
    { label: 'Elementos', url: '/elementos' },
    { label: 'Menú', url: '/elementos/menu' },
    { label: 'Breadcrum', url: '/elementos/menu/breadcrum' }
];
```

### Diccionario de Etiquetas (labelMap)
Para mostrar nombres amigables en lugar de las URLs:

```typescript
// Record<string, string> = Diccionario de string a string
const labelMap: Record<string, string> = {
    'elementos': 'Elementos del Sitio',
    'menu': 'Menú de Navegación',
    'breadcrum': 'Migas de Pan',
    'mapa-sitio': 'Mapa del Sitio'
};

// Uso:
const segmento = 'elementos';
const etiqueta = labelMap[segmento]; // 'Elementos del Sitio'
```

---

## 🏗️ 3. Constructor y la Palabra `this`

### ¿Qué es un Constructor?
El **constructor** es el **primer método que se ejecuta** cuando se crea una instancia de una clase.

```typescript
export class MiComponente {
    nombre: string;
    
    // El constructor se ejecuta AL CREAR el componente
    constructor() {
        this.nombre = 'Mi Componente';
        console.log('¡Componente creado!');
    }
}
```

### La Palabra `this`
`this` hace referencia a **la instancia actual de la clase** (el objeto mismo).

```typescript
export class Usuario {
    nombre: string = 'Juan';
    edad: number = 25;
    
    saludar() {
        // 'this' se refiere a ESTE objeto Usuario
        console.log(`Hola, soy ${this.nombre}`);
        console.log(`Tengo ${this.edad} años`);
    }
}
```

### Inyección de Dependencias en el Constructor
En Angular, usamos el constructor para **inyectar servicios**:

```typescript
export class BreadcrumbsComponent {
    // El Router se inyecta automáticamente
    constructor(private router: Router) {
        // 'this.router' ya está disponible para usar
    }
}
```

---

## 🔄 4. Suscripciones (Subscriptions)

### ¿Qué es una Suscripción?
Una **suscripción** es como suscribirte a un canal de YouTube: recibes notificaciones cada vez que hay algo nuevo.

En Angular, nos **suscribimos a eventos** para recibir datos cuando ocurren.

```typescript
// Nos suscribimos a los eventos del router
this.subscription = this.router.events.subscribe(evento => {
    console.log('Ocurrió un evento de navegación:', evento);
});
```

### ¿Qué es un Observable?
Un **Observable** es una fuente de datos que puede emitir valores en el tiempo.

```
Observable ──────▶ dato1 ──▶ dato2 ──▶ dato3 ──▶ ...
                     ↓         ↓         ↓
              Suscriptor recibe cada dato
```

### Ejemplo: Escuchar Navegación

```typescript
import { Router, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';

export class BreadcrumbsComponent {
    private subscription!: Subscription;
    
    constructor(private router: Router) {
        // Nos suscribimos a eventos de navegación
        this.subscription = this.router.events
            .pipe(
                // Solo nos interesan cuando TERMINA la navegación
                filter(event => event instanceof NavigationEnd)
            )
            .subscribe(event => {
                console.log('Navegación completada:', event);
                this.actualizarBreadcrumbs();
            });
    }
}
```

---

## ♻️ 5. Ciclo de Vida de un Componente

Los componentes tienen un **ciclo de vida** con métodos que se ejecutan en momentos específicos:

```
┌─────────────────────────────────────────────────────┐
│                 CICLO DE VIDA                       │
├─────────────────────────────────────────────────────┤
│  1. constructor()      → Se crea el componente      │
│  2. ngOnInit()         → Se inicializa              │
│  3. ngOnChanges()      → Cambian los @Input         │
│  4. ngDoCheck()        → Detección de cambios       │
│  5. ngOnDestroy()      → Se destruye el componente  │
└─────────────────────────────────────────────────────┘
```

### Los Más Importantes

#### `ngOnInit()` - Inicialización
Se ejecuta **UNA vez** después del constructor. Aquí va la lógica inicial.

```typescript
export class MiComponente implements OnInit {
    datos: any[] = [];
    
    ngOnInit() {
        // Cargar datos, suscribirse a eventos, etc.
        this.cargarDatos();
    }
}
```

#### `ngOnDestroy()` - Limpieza
Se ejecuta cuando el componente se **destruye**. ¡Aquí debes cancelar suscripciones!

```typescript
export class MiComponente implements OnDestroy {
    private subscription!: Subscription;
    
    ngOnDestroy() {
        // ¡MUY IMPORTANTE! Cancelar suscripciones
        this.subscription.unsubscribe();
    }
}
```

### ⚠️ ¿Por qué cancelar suscripciones?
Si no cancelas las suscripciones, siguen activas en memoria aunque el componente ya no exista. Esto causa **memory leaks** (fugas de memoria).

```typescript
// ❌ MAL - No cancela la suscripción
export class MiComponente {
    constructor(private router: Router) {
        this.router.events.subscribe(e => { });
        // ¡Esta suscripción nunca se cancela!
    }
}

// ✅ BIEN - Cancela en ngOnDestroy
export class MiComponente implements OnDestroy {
    private sub!: Subscription;
    
    constructor(private router: Router) {
        this.sub = this.router.events.subscribe(e => { });
    }
    
    ngOnDestroy() {
        this.sub.unsubscribe(); // ¡Limpieza!
    }
}
```

### Patrón: Array de Suscripciones
Cuando tienes **múltiples suscripciones**:

```typescript
export class MiComponente implements OnDestroy {
    private subscriptions: Subscription[] = [];
    
    ngOnInit() {
        // Agregamos cada suscripción al array
        this.subscriptions.push(
            this.router.events.subscribe(e => { })
        );
        this.subscriptions.push(
            this.servicio.datos$.subscribe(d => { })
        );
    }
    
    ngOnDestroy() {
        // Cancelamos TODAS las suscripciones
        this.subscriptions.forEach(sub => sub.unsubscribe());
    }
}
```

---

## 🔪 6. Método `split()` - Cortar Cadenas

El método `split()` **divide una cadena** en un array usando un separador.

```typescript
// Dividir URL en segmentos
const url = '/elementos/menu/breadcrum';
const segmentos = url.split('/');
// Resultado: ['', 'elementos', 'menu', 'breadcrum']

// Dividir por comas
const frutas = 'manzana,pera,uva';
const array = frutas.split(',');
// Resultado: ['manzana', 'pera', 'uva']
```

### Uso en Breadcrumbs

```typescript
// URL actual: /elementos/menu/mapa-sitio
const url = this.router.url;              // '/elementos/menu/mapa-sitio'
const segmentos = url.split('/');          // ['', 'elementos', 'menu', 'mapa-sitio']
const segmentosLimpios = segmentos.filter(s => s !== ''); // ['elementos', 'menu', 'mapa-sitio']
```

---

## 📦 7. Arrays y Diccionarios

### Arrays (Arreglos)
Colección ordenada de elementos, se accede por **índice numérico**.

```typescript
const numeros = [10, 20, 30, 40, 50];
//    índices:   0   1   2   3   4

console.log(numeros[0]);  // 10
console.log(numeros[2]);  // 30
console.log(numeros[4]);  // 50

// Agregar elemento
numeros.push(60);         // [10, 20, 30, 40, 50, 60]
```

### Diccionarios (Record/Object)
Colección de pares **clave-valor**, se accede por clave.

```typescript
const labelMap: Record<string, string> = {
    'elementos': 'Elementos del Sitio',
    'menu': 'Menú Principal',
    'mapa-sitio': 'Mapa del Sitio'
};

// Acceder por clave
console.log(labelMap['elementos']);   // 'Elementos del Sitio'
console.log(labelMap['menu']);        // 'Menú Principal'

// También funciona con notación de punto
console.log(labelMap.menu);           // 'Menú Principal'
```

### Diferencia Principal

| Array | Diccionario |
|-------|-------------|
| Índices numéricos: `[0], [1], [2]` | Claves de texto: `['nombre'], ['edad']` |
| Ordenado | Sin orden garantizado |
| `const arr = [1, 2, 3]` | `const obj = { a: 1, b: 2 }` |

---

## 🚀 8. Punto de Entrada de una App Angular

El **punto de entrada** es donde Angular inicia la aplicación:

```
1. index.html          ← Página HTML principal
2. main.ts             ← Código que arranca Angular
3. app.config.ts       ← Configuración de la app
4. app.component.ts    ← Componente raíz
```

### Flujo de Inicio

```
index.html
    ↓
main.ts (bootstrapApplication)
    ↓
AppComponent (componente raíz)
    ↓
<router-outlet> carga componentes según la ruta
```

---

## 📝 Resumen para el Examen

| Concepto | Definición Rápida |
|----------|-------------------|
| **Router** | Servicio para navegar entre vistas |
| **Routes** | Array de configuración de rutas |
| **router-outlet** | Donde se cargan los componentes |
| **routerLink** | Directiva para crear enlaces |
| **Breadcrumbs** | Navegación con migas de pan |
| **Constructor** | Primer método al crear una clase |
| **this** | Referencia a la instancia actual |
| **Subscription** | Conexión a un Observable |
| **ngOnInit** | Se ejecuta al inicializar componente |
| **ngOnDestroy** | Se ejecuta al destruir componente |
| **split()** | Divide cadenas en arrays |
| **Record** | Diccionario clave-valor |

---

*Documento creado para estudio - Angular 19*



TEMAS VISTOS IN CLASS
ESTRUTRURA DE UN PROYECTO ANGULAR
ARCHIVOS CLAVES
NAVFEGACION EN ROUTES
SUSCRIPCIONES PROMESAS QUE ES Y COMO FUNCIONAN

selector de clases





organizacion y presentacion de informacion para la web


estructura lineal
navegacion secuencial   paso apaso perefecta para procesos  de comprar tutoriales ofromaulrioesextensios el usaurio acanaz  de formaca ordenada sin opciones de desvio



estructrucuta jerarquica

organizacion en nivles con menus y submenus idela para sirios coprotatios grandes ecomme con multples categorias o portaes del conetiondo extensos



estructura  en red
enlaces mutples entre paginas que pemirtens explocarion libre favoece el desucrimieno conentiedo relacioanado
comunoi en wikis y sitios educativos


ejemplo de aplicaciones que usan las tres estructuras
nike, amazon, youtube      








lineal 
ventajas y limitacion

jerarquica
ventajas y limitacion

en red
ventajas y limitacion


REDACCION APROBUDA PARA SITIOS WEB

LENGUAJE CLARO Y FACIL DE LEER
FORMATO VISUAL
JERARQUIA DE ENCABZADOS
LENGUAJE DE USUARIO
OPTIMIZACIONE SEO



-------------------------------
PREPARACION DE LA INFROMACION RELEVANTE PARA LA WEB



frase clave en la landign page

una imagen o algoun hero releante 




priroiza los ensecial
piesna comoel sauio
coerecina totla
calidacio con ptrototipios
multimeda con proposito
images videos  infroagraia aniamcione contenido de calidad

conclusion clavces paeaun sitito webeecto
aquirecura inteligenteredaccio centrd en el srio
preaparioc estrategico



un docuemtno donde plasmemos que vamos apoenr en esa pagina