let nombreProducto: string = "laptop";
let precio: number = 1500;
let enStock: boolean = true;


function obtenerNumero(numero: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(numero)
        }, 1000)
    })
}


function dublicarNumero(numero: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(numero * 2)
        }, 1000)
    })
}



obtenerNumero(10)
    .then((number) => dublicarNumero(number))
    .then((numeroDuplicado) => console.log(numeroDuplicado))