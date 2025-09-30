debugger

/*---------------------------------------------------------------------------------------------------------*/
/*--------------------------------//BLOQUE 1  EJERCICIOS DE ARREGLOS//-----------------------------------------------*/
/*--------------------------------------------------------------------------------------------------------------*/

function RecorrerCaracteres(palabra) {
    let contador = 0;
    for (i = 0; i < palabra.length; i++) {
        contador ++;
    }
    return contador
}   
//RecorrerCaracteres("manzana");


function Apariciones(palabra, letra){
    let contador = 0;
    for (i = 0; i < palabra.length; i++){
        if (palabra[i] === letra) {
            contador++;
        }
    }
    return palabra, contador
}
//("manzana", "z");

function Invertir(palabra){
    let palabraInvertida = "";
    for (i = palabra.length - 1; i >= 0; i--){
        palabraInvertida += palabra[i];
    }
    return palabraInvertida
}
//Invertir("manzana");

function Comparar(palabra1, palabra2){
    respuesta = "";
        if (palabra1.length > palabra2.length){
            respuesta = palabra1
        } else if (palabra2.length > palabra1.length){
            respuesta = palabra2
        }else{
            respuesta = `Ambas palabras tienen las misma cantidad de letras `;
        }
        return respuesta
}

//Comparar("pera","holas");

function iniciales(nombre) {
    let resultado = "";
    for (let i = 0; i < nombre.length; i++) {
        if (i === 0 || nombre[i - 1] === " ") {
        resultado += nombre[i].toUpperCase() + ".";
        }
    }
    return resultado
}
//iniciales("dani lara");

function palidromo(palabra){
        r = Invertir(palabra)

    if (palabra === r){
            resultado = "true";
    }else{
            resultado = "false"
    }
    return resultado
}   
//palidromo("amar");

function reemplazarCaracter(palabra, caracterViejo, caracterNuevo) {
    let nuevaPalabra = "";  
    for (let i = 0; i < palabra.length; i++) {
        if (palabra[i] === caracterViejo) {
            nuevaPalabra += caracterNuevo;  
        } else {
            nuevaPalabra += palabra[i];
        }   
    }
    return nuevaPalabra;
}

//reemplazarCaracter("manzana", "a", "o");

function compararFrases(frase1, frase2){
    r = Comparar(frase1, frase2)
    return r
}
//compararFrases("hola me gusta el fuchibol", "hola me gusta el futbol");

function CaracterElegido(frase, letra){
    r = Apariciones(frase, letra);
    return r 
}
//CaracterElegido("hola como sos", "o");

function SepararPalabras(frase){
    let palabras = frase.split(" ");
    let resultado = "";
    for (let i = 0; i < palabras.length; i++){
        resultado += palabras[i]+"\n";
    }  
    //alert(`La frase "${frase}" tiene ${palabras.length} palabras`);
    return resultado
}
//SepararPalabras("hola me gusta el futbol");


/*---------------------------------------------------------------------------------------------------------*/
/*--------------------------------//BLOQUE 2  EJERCICIOS DE ARREGLOS//-----------------------------------------------*/
/*--------------------------------------------------------------------------------------------------------------*/



function ContarVariasCaracter(palabras) {
    for (let i = 0; i < palabras.length; i++){
        r = ContarCaracter(palabras[i]);
    }   
        return r
}
//ContarVariasCaracter(["manzana", "pera", "banana"]);

function variasApariciones(palabras, letra) {
    for(let i=0; i < palabras.length; i++){
        //let letra = prompt(`Ingrese la letra que desea buscar en la palabra: ${palabras[i]}`);
        r = Apariciones(palabras[i], letra);
    }  
        return r    
}
//variasApariciones(["estudio programacion", "me gusta el cafe"], "a"); 

function variasInvertir(palabras) {
    for (let i = 0; i < palabras.length; i++){
        r = Invertir(palabras[i]);
    }
        return r
}
//variasInvertir(["Quito", "Lima"]);

function variasComparar(pares) {
    for (let i = 0; i < pares.length; i++){
        r = Comparar(pares[i][0], pares[i][1]);
    } 
        return r
}

//variasComparar([["manzana", "pera"],["banana", "sandias"]]);  

function variasIniciales(nombres) {
    for (let i = 0; i < nombres.length; i++){
        r = iniciales(nombres[i]);
    }
    return r
}       
//variasIniciales(["Dani lara", "Juan perez"]);

function variosReemplazarCaracter(palabras, caracterViejo, caracterNuevo) {
    for (let i = 0; i < palabras.length; i++){
        reemplazarCaracter(palabras[i], caracterViejo, caracterNuevo);
    }
}
//variosReemplazarCaracter(["manzana", "pera"], "a", "i");

function variosPalindromos(palabras) { 
    for (let i = 0; i < palabras.length; i++){
        palidromo(palabras[i]);
    }
}
//variosPalindromos(["ana", "amar", "seres"]);

function CompararFrasesVarias(pares) {     
    for (let i = 0; i < pares.length; i++){
        alert(compararFrases(pares[i][0], pares[i][1]));
    }   
}
//CompararFrasesVarias([["hola estudio programacion", "yo estudio ingles"], ["hola", "que tal"]]);

function CaracterElegidoVarias(lista) {
    for (let i = 0; i < lista.length; i++){
        let frase = lista[i][0] 
        let letra = lista[i][1]
        r = CaracterElegido(frase, letra);
    }
        return r

}
//CaracterElegidoVarias([["me gusta programar","a"],["mi mama me mima","m"]]);

function SepararPalabrasVarias(frases) {
    for (let i = 0; i < frases.length; i++){
    r = SepararPalabras(frases[i]);
    }   
        return r
}
//SepararPalabrasVarias(["BUENOS DIAS ME PUEDE AYUDAR?", "BUENAS TARDES VENDAME"]);




/*--------------------------------------------------------------------------------------------------------------*/
/*--------------------------------/BLOQUE 3: Problemas Secuenciales Numéricos/----------------------------------------------------*/
/*---------------------------------------------------------------------------------------------------------*/


/*BLOQUE 3
Bloque 3: Problemas Secuenciales Numéricos (10 ejercicios, sin
arreglos)
Aquí se plantean ejercicios numéricos básicos donde se procesan valores
individuales o pocos números fijos.
*/

function promedio(a, b, c, d, e){
    let cantidad = 5
    let suma = a+b+c+d+e
    let promedio = suma / cantidad
return promedio
}
//promedio(5,7,3,9,6)

function parImpar(numeros){
    if(numeros % 2 == 0){
        return "true"
    } else {
        return "false"
    }
}
//parImpar(2);

function mayoresEdadN(edades) {
    let contador = 0;
    for (let i = 0; i < edades; i++) {
        let edad = parseInt(prompt(`Ingrese la edad #${i + 1}:`));
        if (edad >= 18) {
            contador++;
        }
    }
    return contador;
}

//mayoresEdadN(5);

//RESVISAR, NO COMPLE SU FUNCION
function buscarValor(a, b, c, d, valor) {
    let resultado = "";
    if (a === valor){resultado = 1} else { resultado = -1}
    if (b === valor){resultado = 2} else { resultado = -1}
    if (c === valor){resultado = 3} else { resultado = -1}
    if (d === valor){resultado = 4} else { resultado = -1}
        //resultado = -1// en caso de que el valor no haya sido encontrado
    if(resultado !== -1){
        alert("El valor " + valor + " si existe" );
    }else{
        alert("El valor " + valor + " no existe");
    }
}
//buscarValor(4,5,7,2,"7");

function concatenar(palabras){
    let salida = ""
    for (let i = 0; i < palabras.length; i++){
        salida += palabras[i] + " "
    }
    return salida
}
//concatenar(["hola", "me gusta", "el futbol"]);

function calcularCubosN(numeros) {
    let resultado = ""; // aquí guardamos los cubos en texto
    for (let i = 0; i < numeros.length; i++) {
        let cubo = numeros[i] * numeros[i] * numeros[i]; // calculamos el cubo
        resultado += `El cubo de ${numeros[i]} es ${cubo}\n`; // concatenamos
    }
    return resultado;
}
//calcularCubosN([4,3,2]); 

function tablaMultiplicar(n){
    let resultado = "";
    for (let i = 1; i <= 10; i++) {
        resultado += `${n} x ${i} = ${n * i}\n`;    
    }
    return resultado
}
//tablaMultiplicar(5);

function factorial(n){
    let ac = 1;
        while (n > 1){
            ac= ac * n
            n = n - 1
    }
    /*resultado = 4,3,2,1 "descompone el numero hasta llegar a 1"
    resultado = 4*3*2*1 = 24 "multiplca el numero en secuencia por el anterior hasta llegar a 1"*/
    return ac
}
//factorial(6);

function serieParImpar(numeros) {
    let ci = 0; 
    for(let i = 0 ; i < numeros.length; i++){
        R = parImpar(numeros[i])
        if( R === "true"){
            ci++
        }
    }
    return ci
}
//serieParImpar([2, 5, 7, 8, 10]);

function sumarGrupos(a1, a2, a3, b1, b2, b3) {
    let grupos = []
    let c1 = a1 + b1;
    let c2 = a2 + b2;
    let c3 = a3 + b3;
        grupos.push(c1, c2, c3)
return grupos
}
//sumarGrupos(2, 4, 6, 1, 3, 5);


/*------------------------------------------------------------------------------------------------------------------*/
/*-------------/------/------/------BLOQUE 4: Problemas Numéricos con Arreglos------/------/------/-----------------------------------*/
/*---------------------------------------------------------------------------------------------------------------*/



/*Bloque 4: Problemas Numéricos con Arreglos (10 ejercicios)
Aquí se toman los mismos problemas del Bloque 3 pero ahora
procesados con arreglos, lo que permite manejar N valores dinámicos*/


function promedioArreglo(numeros) {
    r = promedio(numeros[0],numeros[1],numeros[2],numeros[3],numeros[4]);
    return r
}
//promedioArreglo([5, 7, 3, 9, 6]);

function imparesArreglo(numeros){
    let impares = []
    let contador = 0;
    for (let i = 0; i < numeros.length; i++){
        r = parImpar(numeros[i]);
    if (r === "false"){
            impares.push(numeros[i])
            contador++
        }
    }
        return contador
}
//imparesArreglo([2, 5, 7, 8, 10]);

function mayoresEdadArreglo(edades){
    let mayores = []
    let contador = 0;
    for(let i = 0; i < edades.length; i++){
        if (edades[i] >= 18) {
            mayores.push(edades[i]);
            contador++
        }
    }   
    return mayores
}
//mayoresEdadArreglo([15, 22, 18, 30, 12]);

function buscarNumeroArreglo(numeros, valor){
    let existe = false;
    for (let i = 0; i < numeros.length; i++){
        if(numeros[i] === valor){
            existe = true;
            break;
        }
    }
    if(existe === true){
        resultado = "valor encontrado"
    }else{
        resultado = "valor no encontrado"
    }
    return resultado
}
//buscarNumeroArreglo([4,5,2,12],"5");

function concatenarArreglo(palabras){
    r = concatenar(palabras);
    return r
}
//concatenar(["hola", "me gusta ","el futbol"]);

function cubosDeArreglo(numeros) {
    r = calcularCubosN(numeros);
    return r
}
//cubosDeArreglo([2,3,4]);

function multiplicacionArreglo(ns){
    for(let i = 0; i < ns.length; i++){
    r = tablaMultiplicar(ns[i])
    }
    return r
}
//multiplicacionArreglo([5, 2])

function factorialArreglo(n){
let array = []
    for(let i = 0; i < n.length; i++){
        r = factorial(n[i])
        array.push(r)
    }
        return array
}
//factorialArreglo([4,6])

function copiarParesArreglo(numeros) {
    let resultado = [];
    for (let i = 0; i < numeros.length; i++) {
        r = parImpar(numeros[i])

        if(r === "true"){
            resultado.push(numeros[i])
        }
    }
    return resultado
}
//copiarParesArreglo([2, 5, 7, 8, 10])

function sumaArreglo(grupo1, grupo2) {
    let resultado = [];
    for (let i = 0; i < grupo1.length; i++) {
        resultado.push(grupo1[i] + grupo2[i]);
    }
    return resultado;
}
//sumaArreglo([2, 4, 6], [1, 3, 5]);
