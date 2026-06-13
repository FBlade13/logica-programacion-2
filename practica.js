let celsius = Number(prompt("Ingrese la temperatura en grados Celsius"));

if (celsius >= 0 || celsius < 0) {

    let kelvin = celsius + 273.15;
    let fahrenheit = (celsius * 9 / 5) + 32;

// Se muestra por consola
    console.log("Grados Kelvin: " + kelvin);
    console.log("Grados Fahrenheit: " + fahrenheit);

// Mostras por DOM

document.getElementById("resultado").innerHTML =
        "<h3>Resultados</h3>" +
        "<p>Grados Kelvin: " + kelvin + "</p>" +
        "<p>Grados Fahrenheit: " + fahrenheit + "</p>";

    } else {

 console.log("Debe ingresar un valor numérico");

    document.getElementById("resultado").innerHTML =
        "<p>Debe ingresar un valor numérico</p>";

}

