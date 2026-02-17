"use strict";
// Ejercicio 1
Object.defineProperty(exports, "__esModule", { value: true });
// class Usuario{
//     public nombre: string;
//     public apellido: string;
//     public telefono: number;
//     public correo: string;
//     private coIdentificación: number
//     constructor(nombre: string, apellido: string, telefono:number, correo: string, coIdentificación: number){
//         this.nombre= nombre;
//         this.apellido= apellido;
//         this.telefono=telefono;
//         this.correo= correo;
//         this.coIdentificación= coIdentificación
//     }
// }
// let Us1= new Usuario("Damary", "Ambrocio", 60412317, "damary2007@gmail.com", 1234);
// console.log(Us1);
// Ejercicio 2
// class Pagar{
//     NomProducto: string;
//     cantidad: number;
//     precio: number
//     constructor(NomProducto: string, cantidad: number, precio: number){
//         this.NomProducto= NomProducto;
//         this.cantidad=cantidad;
//         this.precio=precio
//     }
//     descuento(): void{
//     }
// }
// Ejercicio 3
class edad {
    constructor(añoNacimiento) {
        this.añoNacimiento = añoNacimiento;
    }
    estado() {
        let año = 2026;
        let EDAD = año - this.añoNacimiento;
        if (año - this.añoNacimiento <= 2) {
            console.log("Es un bebe");
        }
        else if (año - this.añoNacimiento <= 10) {
            console.log("Es un niño/niña");
        }
        else if (año <= 14) {
            console.log("Es un preadolecente");
        }
        else if (año - this.añoNacimiento <= 17) {
            console.log("Es un adolecente");
        }
        else if (año - this.añoNacimiento <= 30) {
            console.log("Es un joven");
        }
        else if (año - this.añoNacimiento <= 50) {
            console.log("Es un adulto");
        }
        else if (año - this.añoNacimiento > 50) {
            console.log("Es un adulto mayor");
        }
    }
}
let persona = new edad(2007);
persona.estado;
//# sourceMappingURL=index.js.map