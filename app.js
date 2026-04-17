function calcularIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    if (peso === "" || altura === "") {
        alert("Preencha os campos!");
        return;
    }

    let imc = peso / (altura * altura);

    document.getElementById("resultado").innerHTML =
        "IMC: " + imc.toFixed(2);
}

async function salvarIMC() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let texto = document.getElementById("resultado").innerText;

    if (texto === "") {
        alert("Calcule primeiro!");
        return;
    }

    let imc = texto.replace("IMC: ", "");

    try {
        await fetch("/salvar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ peso, altura, imc })
        });

        alert("Salvo com sucesso!");
        carregarLista();

    } catch (error) {
        console.error("Erro ao salvar:", error);
    }
}

async function carregarLista() {
    let resposta = await fetch("/ler");
    let dados = await resposta.json();

    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    dados.forEach(item => {
        let li = document.createElement("li");
        li.innerHTML = `IMC: ${item.imc}`;
        lista.appendChild(li);
    });
}

window.onload = carregarLista;