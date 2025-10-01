let num1 = null;
let num2 = null;
let operador = null;
let resultado = null;

const display = document.getElementById("display");
const historico = document.getElementById("historico");

function insert(valor) {
  if (valor === ',' || valor === '.') {
    if (!display.value.includes('.') && !display.value.includes(',')) {
      display.value += '.';
    }
  } else {
    display.value += valor;
  }
}

function debugar(){
  console.log({num1, num2, operador, resultado});   
}

function setOperador(op) {
  if (display.value === "") return;
  num1 = parseFloat(display.value.replace(',', '.'));
  operador = op;
  display.value = "";
}

function calcular() {
  if (num1 === null || operador === null || display.value === "") return;

  num2 = parseFloat(display.value.replace(',', '.'));

  switch (operador) {
    case "+": resultado = num1 + num2; break;
    case "-": resultado = num1 - num2; break;
    case "*": resultado = num1 * num2; break;
    case "/": resultado = num2 !== 0 ? num1 / num2 : "Erro"; break;
  }

  display.value = resultado;

  if (resultado !== "Erro") {
    const v1 = num1;
    const v2 = num2;
    const vr = resultado;

    const item = document.createElement("li");

    const spanNum1 = document.createElement("span");
    spanNum1.textContent = v1;
    spanNum1.title = "Clique para usar este número";
    spanNum1.onclick = () => {
      display.value = String(v1);
      //num1 = v1;
      //operador = null;
      //resultado = null;
    };

    const spanOperador = document.createElement("span");
    spanOperador.textContent = ` ${operador} `;
    spanOperador.classList.add("oper");

    const spanNum2 = document.createElement("span");
    spanNum2.textContent = v2;
    spanNum2.title = "Clique para usar este número";
    spanNum2.onclick = () => {
      display.value = String(v2);
      //num1 = v2;
      //operador = null;
      //resultado = null;
    };

    const spanIgual = document.createElement("span");
    spanIgual.textContent = " = ";
    spanIgual.classList.add("oper");

    const spanResultado = document.createElement("span");
    spanResultado.textContent = vr;
    spanResultado.title = "Clique para usar este resultado";
    spanResultado.onclick = () => {
      display.value = String(vr);
      //num1 = vr;
      //operador = null;
      //resultado = vr;
    };

    item.appendChild(spanNum1);
    item.appendChild(spanOperador);
    item.appendChild(spanNum2);
    item.appendChild(spanIgual);
    item.appendChild(spanResultado);
    historico.appendChild(item);
    num2 = null;
    operador = null;
    resultado = null;
    num1 = null;
  }

  num1 = (resultado === "Erro" ? null : resultado);
  operador = null;
  num2 = null;
}

function backspace() {
  display.value = display.value.split("").slice(0, -1).join("");
}

function limpar() {
  display.value = "";
  num1 = null;
  num2 = null;
  operador = null;
  resultado = null;
}
