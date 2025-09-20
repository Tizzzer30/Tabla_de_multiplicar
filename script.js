function calcular() {
    let numero = document.getElementById("valor1").value;
    let tabla = document.getElementById("resultado");
    let total = document.getElementById("rsuma");
    let suma = 0;

    if (numero >= 1 && numero <= 10) {
        tabla.innerHTML = "";
        total.innerHTML = "";

        for (let i = 1; i <= 10; i++) {
            let resultado = numero * i;
            tabla.innerHTML += numero + " x " + i + " = " + resultado + "<br>";
            suma += resultado;
        }
        total.innerHTML = "La suma es: " + suma;
    } else {
        alert("¡Error! Debes poner un número del 1 al 10.");
    }
}