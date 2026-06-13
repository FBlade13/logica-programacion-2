let celsius = Number(prompt("Ingrese la temperatura en grados Celsius"));

if (celsius >= 0 || celsius < 0) {

    let kelvin = celsius + 273.15;
    let fahrenheit = (celsius * 9 / 5) + 32;

    console.log("Grados Kelvin: " + kelvin);
    console.log("Grados Fahrenheit: " + fahrenheit);

    alert(
        "Grados Kelvin:" + kelvin + "\nGrados Fahrenheit:" + fahrenheit);


} else {

    alert("Debe ingresar un valor numérico");

}

