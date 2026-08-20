function sumar() {
	var num1 = parseInt(document.getElementById("num1").value);
	var num2 = parseInt(document.getElementById("num2").value);
	var resultado = num1 + num2;
	document.getElementById("resultado").value = resultado;
}

function restar() {
	var num1 = parseInt(document.getElementById("num1").value);
	var num2 = parseInt(document.getElementById("num2").value);
	var resultado = num1 - num2;
	document.getElementById("resultado").value = resultado;
}

function multiplicar() {
	var num1 = parseInt(document.getElementById("num1").value);
	var num2 = parseInt(document.getElementById("num2").value);
	var resultado = num1 * num2;
	document.getElementById("resultado").value = resultado;
}

function dividir() {
	var num1 = parseInt(document.getElementById("num1").value);
	var num2 = parseInt(document.getElementById("num2").value);
	var resultado = num1 / num2;
	document.getElementById("resultado").value = resultado;
}

function potencia() {
	var num1 = parseInt(document.getElementById("num1").value);
	var num2 = parseInt(document.getElementById("num2").value);
	var resultado = Math.pow(num1, num2);
	document.getElementById("resultado").value = resultado;
}

function raizCuadrada() { 
	var num1 = parseInt(document.getElementById("num1").value);
	if (num1 < 0) {
		document.getElementById("resultado").value = "Error: No real";
	} else {
		var resultado = Math.sqrt(num1);
		document.getElementById("resultado").value = resultado;
	}
}