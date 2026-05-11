const form = document.getElementById("formVeiculo");
const lista = document.getElementById("lista");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const modelo = document.getElementById("modelo").value.trim();
  const marca = document.getElementById("marca").value.trim();
  const placa = document.getElementById("placa").value.trim();
  const ano = parseInt(document.getElementById("ano").value);
  const valor = parseFloat(document.getElementById("valor").value);
  const combustivel = document.querySelector("input[name='combustivel']:checked")?.value;

  if (!modelo || !marca || !placa || !ano || !valor || !combustivel) {
    alert("Preencha todos os campos!");
    return;
  }

  const anoAtual = new Date().getFullYear();
  const idade = anoAtual - ano;

  const seguro = valor * 0.10;

  let ipva = 0;
  let ipvaTexto = "";

  if (idade > 20) {
    ipvaTexto = "Isento";
  } else {
    switch (combustivel) {
      case "gasolina": ipva = valor * 0.20; break;
      case "etanol": ipva = valor * 0.15; break;
      case "bicombustivel": ipva = valor * 0.10; break;
      case "hibrido": ipva = valor * 0.08; break;
      case "eletrico": ipva = valor * 0.02; break;
    }
    ipvaTexto = "R$ " + ipva.toFixed(2).replace(".", ",");
  }

  const total = seguro + ipva;

  const linha = document.createElement("tr");

  if (idade > 20) {
    linha.classList.add("isento");
  }

  linha.innerHTML = `
    <td>${modelo}</td>
    <td>${marca}</td>
    <td>${placa}</td>
    <td>${idade} anos</td>
    <td>R$ ${valor.toFixed(2).replace(".", ",")}</td> <!-- NOVO -->
    <td>R$ ${seguro.toFixed(2).replace(".", ",")}</td>
    <td>${ipvaTexto}</td>
    <td>R$ ${total.toFixed(2).replace(".", ",")}</td>
    <td><button onclick="remover(this)">X</button></td>
  `;

  lista.appendChild(linha);

  form.reset();
});

function remover(botao) {
  botao.parentElement.parentElement.remove();
}