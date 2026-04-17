let historico = [];
let ultimoResultado = "";

function calcularIMC() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (isNaN(peso) || isNaN(altura) || altura <= 0) {
        alert("Insere valores válidos aí...");
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(2);

    let classificacao = "";

    if (imc < 18.5) {
        classificacao = "Abaixo do peso";
    } else if (imc < 25) {
        classificacao = "Peso normal";
    } else if (imc < 30) {
        classificacao = "Sobrepeso";
    } else {
        classificacao = "Obesidade";
    }

    ultimoResultado = `IMC: ${imc} - ${classificacao}`;
    document.getElementById("resultado").innerText = ultimoResultado;
}

function salvarIMC() {
    if (ultimoResultado === "") {
        alert("Calcula primeiro!");
        return;
    }

    historico.push(ultimoResultado);

    const lista = document.getElementById("listaHistorico");
    lista.innerHTML = "";

    historico.forEach(item => {
        const li = document.createElement("li");
        li.innerText = item;
        lista.appendChild(li);
    });
}