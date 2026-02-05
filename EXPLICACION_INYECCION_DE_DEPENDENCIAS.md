# 💉 Conceptos Clave: DI y @Injectable

Antes de ver código, es crucial entender la diferencia entre estos dos conceptos.

---

## 1. ¿Qué es la Inyección de Dependencias (DI)?
**Es el SISTEMA (El "Portero").**

> **Definición Formal:** Es un patrón de diseño donde una clase recibe sus dependencias desde una fuente externa en lugar de crearlas ella misma.

> **Definición Sencilla:** Es la regla de **"No construyas tus herramientas, pídelas"**.
> En lugar de hacer `new Herramienta()`, simplemente la pides en el constructor y Angular te la entrega.

---

## 2. ¿Qué es un `@Injectable`?
**Es la ETIQUETA (El "Boleto").**

> **Definición Formal:** Es un decorador que marca una clase como disponible para el sistema de Inyección de Dependencias.

> **Definición Sencilla:** Es un permiso o etiqueta que le pones a una clase para decirle a Angular: **"Esta clase es un SERVICIO. Regístrala y permíteme compartirla con quien la pida."**

---

## 🆚 Diferencia Rápida

| Concepto | ¿Qué es? | ¿Para qué sirve? |
| :--- | :--- | :--- |
| **Inyección de Dependencias** | Es el **Sistema** | Se encarga de **buscar y entregar** las herramientas. |
| **`@Injectable`** | Es la **Marca** | Se encarga de **dar permiso** a una clase para ser usada por el sistema. |

---

## 3. Los 3 Actos: Entendiendo el Flujo

Para entender cuándo ocurre cada cosa, velo como estos 3 actos:

### 1. El Acto de PEDIR ("Inyección de Dependencias")
*   **¿Cuándo pasa?** En el `constructor` de tu componente.
*   **¿Qué significa?** Cuando tu Clase dice: *"Necesito un martillo, dámelo"*.

### 2. El Acto de DAR ("Proveer")
*   **¿Cuándo pasa?** Cuando el sistema DI entra en acción.
*   **¿Qué significa?** Cuando Angular dice: *"Ten, aquí está el martillo que pediste"*. (El sistema que entrega la herramienta).

### 3. El Acto de TENER PERMISO ("@Injectable")
*   **¿Cuándo pasa?** Al definir la clase del servicio.
*   **¿Qué significa?** Cuando le pones el sello a la clase Martillo para decir: *"Este martillo es seguro y se puede prestar a quien lo pida"*.

### 📊 Resumen de Acciones
| Término | Acción | Significado |
| :--- | :--- | :--- |
| **`@Injectable`** | **ETIQUETAR** | Dar permiso para ser usado. |
| **Inyección (DI)** | **CONECTAR** | Pedir y Recibir. |
| **Proveedor** | **ENTREGAR** | El que **tiene** la herramienta y la da. |

---


## 4. ¿Para qué usamos Servicios? (Los 3 Poderes de un Injectable)
Una vez que marcamos una clase como `@Injectable`, la usamos principalmente para 3 cosas.

### 1. El Poder de la MEMORIA (Mantener Estado) 🧠
*   **Problema:** Los componentes (páginas) mueren y nacen. Si cambias de página, se borra.
*   **Solución:** Angular garantiza que **LA MISMA INSTANCIA** de tu servicio (Singleton) se recicla una y otra vez.
*   *Mecanismo:* Todos los componentes leen y escriben en el mismo objeto que vive en la memoria de Angular.

### 2. El Poder del EXPERTO (Centralizar Lógica) 🤓
*   **Problema:** Tienes una fórmula o lógica compleja.
*   **Solución:** La escribes UNA SOLA VEZ en el servicio.
*   *Ventaja:* Código más limpio y fácil de mantener.

### 3. El Poder del MENSAJERO (Conexión APIs) 📡
*   **Problema:** Los componentes no deben saber cómo hablar con Internet.
*   **Solución:** El servicio se encarga de las peticiones HTTP (`GET`, `POST`) y entrega los datos listos.


