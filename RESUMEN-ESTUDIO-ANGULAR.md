# 📚 Resumen de Estudio - Angular

## 1. Archivos de Configuración

| Archivo | ¿Para qué sirve? |
|---------|-----------------|
| `tsconfig.json` | Configuración de TypeScript: qué tan estricto, estructura de carpetas, qué incluir/excluir |
| `package.json` | Dependencias del proyecto: scripts, dependencies y devDependencies |
| `package-lock.json` | Versiones exactas de dependencias (se genera automáticamente) |
| `angular.json` | Configuración de Angular: cómo compilar, estilos/scripts globales, carpeta `dist/` |

---

## 2. Flujo de Ejecución de Angular

```
1. index.html se carga (tiene <app-root> vacío)
        ↓
2. main.ts se ejecuta → bootstrapApplication(AppComponent)
        ↓
3. AppComponent se carga (tiene <app-layout>)
        ↓
4. LayoutComponent se carga (tiene <router-outlet>)
        ↓
5. Router decide qué componente cargar según la URL
        ↓
6. Usuario ve la página
```

---

## 3. Ciclo de Vida de Componentes

| Método | ¿Cuándo se ejecuta? |
|--------|---------------------|
| `constructor` | Cuando se crea el componente (recibe herramientas - DI) |
| `ngOnInit` | Cuando el componente está listo para trabajar |
| `ngOnDestroy` | Cuando el componente se destruye (limpieza) |

---

## 4. Routing

| Concepto | ¿Qué es? |
|----------|----------|
| `app.routes.ts` | Define QUÉ componente va con cada URL |
| `<router-outlet>` | Define DÓNDE se muestra ese componente |
| `routerLink` | Directiva para crear enlaces de navegación |

### Ejemplo de ruta:
```typescript
{ path: 'menu', component: MenuComponent }
// Cuando la URL es /menu, carga MenuComponent en router-outlet
```

---

## 5. Tipos de Renderizado

| Tipo | ¿Dónde se genera el HTML? |
|------|---------------------------|
| **SPA** | En el navegador del usuario (Angular por defecto) |
| **SSR** | En el servidor en cada petición |
| **SSG** | En el servidor al compilar |

---

## 6. Suscripciones (RxJS)

**Suscripción = Estar alerta de lo que cambia y reaccionar**

```typescript
// Suscribirse a eventos del router
this.subscription = this.router.events.subscribe(() => {
    // Se ejecuta cuando hay navegación
});

// Cancelar al destruir el componente
ngOnDestroy() {
    this.subscription.unsubscribe();
}
```

**¡IMPORTANTE!** Siempre desuscribirse para evitar fugas de memoria.

---

## 7. Dependencias de package.json

| Tipo | ¿Para qué? |
|------|-----------|
| `dependencies` | Librerías que la app NECESITA para funcionar |
| `devDependencies` | Librerías solo para desarrollo (testing, compilador) |
| `scripts` | Atajos para comandos (`npm start`, `npm run build`) |

---

## 8. Librerías Importantes

| Librería | ¿Qué hace? |
|----------|-----------|
| `zone.js` | Detecta cambios automáticamente (será reemplazado por Signals) |
| `rxjs` | Programación reactiva (suscripciones, observables) |

---

## 9. Decorador @Component

```typescript
@Component({
  selector: 'app-nombre',     // Nombre de la etiqueta HTML
  standalone: true,           // Componente autónomo
  imports: [RouterModule],    // Lo que usa en el HTML
  templateUrl: './nombre.component.html',
  styleUrls: ['./nombre.component.css']
})
```

---

## 10. Inyección de Dependencias

**Patrón de diseño** que le pasa SERVICIOS/HERRAMIENTAS a un componente.

```typescript
constructor(private router: Router) {
    // Router es inyectado automáticamente
}
```

---

## 11. BreadcrumbsComponent - Análisis

### Importaciones:
- `Component, OnDestroy` → Crear componente y limpiar
- `Router, NavigationEnd` → Leer URL y saber cuándo termina navegación
- `filter, Subscription` → Filtrar eventos y guardar suscripción
- `NgFor, NgIf` → Directivas para el HTML

### Flujo:
1. Constructor se suscribe a eventos del router
2. Cuando navegación termina (`NavigationEnd`), ejecuta `buildBreadcrumbs()`
3. `buildBreadcrumbs()` lee la URL, la divide en segmentos, crea las migas
4. `ngOnDestroy()` cancela la suscripción

---

**Fecha de estudio: 16 de Enero 2026**
