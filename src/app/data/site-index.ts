import { BreadcrumComponent } from "../component/shared/breadcrum/breadcrum.component";

export type SiteItemType = 'pagina' | 'seccion';

export type SiteItem = {
    id: string;
    title: string;
    description: string;
    path: string;          // ruta Angular, ej: '/menu'
    type: SiteItemType;    // para filtrar (búsqueda avanzada)
    section: string;       // para filtrar por tema/sección
    keywords: string[];    // búsqueda simple
    otro?: String;// el simbolo de interrogación indica que el atributo puede ser opcional
};

export const SITE_INDEX: SiteItem[] = [
    {
        id: 'inicio',
        title: 'Inicio',
        description: 'Página principal del sitio de práctica.',
        path: '/',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['inicio', 'home', 'principal', 'estructura'],
        otro: "asdasd"
    },
    {
        id: 'elementos',
        title: 'Elementos del sitio',
        description: 'Identifica los elementos que componen un sitio web.',
        path: '/elementos',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['elementos', 'sitio', 'header', 'footer', 'main', 'layout'],
    },
    {
        id: 'menu',
        title: 'Menú',
        description: 'Elementos principales del menú web y su utilidad.',
        path: '/menu',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['menu', 'navegación', 'navbar', 'links', 'persistente'],
    },
    {
        id: 'breadcrumbs',
        title: 'Breadcrumbs',
        description: 'Describe el funcionamiento y utilidad de los breadcrumbs.',
        path: '/breadcrumbs',
        type: 'pagina',
        section: 'Navegación',
        keywords: ['breadcrumbs', 'migas', 'ruta', 'navegación', 'ux'],
    },
    {
        id: 'mapa',
        title: 'Mapa del sitio',
        description: 'Diseño del mapa del sitio y relación con la navegación.',
        path: '/mapa-sitio',
        type: 'pagina',
        section: 'Estructura del sitio',
        keywords: ['mapa', 'sitio', 'sitemap', 'estructura', 'rutas'],
    },
    {
        id: 'error404',
        title: 'Error 404',
        description: 'Página para rutas no existentes (404).',
        path: '/no-existe',
        type: 'seccion',
        section: 'Errores',
        keywords: ['404', 'error', 'no encontrado', 'ruta'],
    },
];
//lo primero que ee ejcutade una clase es el conturctor y busca o ve las rutas

//diferntes tipps de menus , breadcum paa uqe son lo rbeadcrums eleenos busqueday elemtnos toods los elemntosos elemetnoes delapagina
//bien estucutura que el texto no debe star bien satura resaltar eleetmenotsiniion un resumen elemtnos ocsas de los emenots en menu cunatos menos ay comose ocnfiugra cuales hay

//tipos culaes hay BreadcrumCompon


//mapa del sitio que se una pagina 
/** 
 * 
 * 
 * 
en incio esta es la amteria tl esta es la unida 1  añadir estilos un disñeñobien hecho   para anuglar abalmso de dos cosas sia balmos de comoentes el html va es su compeonte.html

tiposfe breadcrums y de busqueda tiposde busqueda 


sitioestrucutra almnos->califaciones 







*/



