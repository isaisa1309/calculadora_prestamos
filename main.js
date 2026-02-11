let a = document.querySelector("#primerNumero");
let b = document.querySelector("#segundoNumero");
let c = document.querySelector("#tercerNumero");

let resultado = document.querySelector("#resultado");

function sumar() {

let num1 = parseFloat(a.value);
let num2 = parseFloat(b.value);
let num3 = parseFloat(c.value);

if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
resultado.classList.remove("d-none");
resultado.textContent = "Complete todos los campos";
return;
}


let total = num1 + num2 + num3;

resultado.classList.remove("d-none");
resultado.innerHTML = `<strong>Resultado:</strong> ${total}`;

}
