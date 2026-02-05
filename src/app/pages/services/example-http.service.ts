import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/**
 * 1. Definimos qué forma tienen los datos que vamos a traer (El Molde)
 */
export interface Cliente {
    id: number;
    nombre: string;
    email: string;
}

@Injectable({
    providedIn: 'root' // <--- 2. LA ETIQUETA: "Soy un Servicio disponible para todos"
})
export class ClientesService {

    // URL falsa para el ejemplo
    private apiUrl = 'https://mi-api-falsa.com/clientes';

    // 3. INYECCIÓN (Pedir): Pedimos el 'HttpClient' (El teléfono para llamar a internet)
    constructor(private http: HttpClient) { }


    // --- FUNCIONALIDADES (Los Poderes) ---

    /**
     * Poder: TRAER DATOS (GET)
     * Analogía: "Oye API, dame la lista de todos los clientes"
     */
    obtenerClientes(): Observable<Cliente[]> {
        return this.http.get<Cliente[]>(this.apiUrl);
    }

    /**
     * Poder: BUSCAR UN DATO (GET con ID)
     * Analogía: "Oye API, dame la info del cliente número 5"
     */
    buscarCliente(id: number): Observable<Cliente> {
        return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
    }

    /**
     * Poder: ENVIAR DATOS (POST)
     * Analogía: "Oye API, guárdame este nuevo cliente en tu base de datos"
     */
    crearCliente(nuevoCliente: Cliente): Observable<Cliente> {
        return this.http.post<Cliente>(this.apiUrl, nuevoCliente);
    }

    /**
     * Poder: BORRAR DATOS (DELETE)
     * Analogía: "Oye API, borra al cliente 5"
     */
    borrarCliente(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}
