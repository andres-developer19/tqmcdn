window.addEventListener('load', function(event) {
  console.log('Página cargada');
let carroCounter = 1;

document.getElementById("addRowBtn").addEventListener("click", addRow);

function addRow() {
    let tbody = document.querySelector("#tartasTable tbody");

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${carroCounter++}</td>
        <td><input type="number" class="inicial" value="224"></td>
        <td><input type="number" class="rotas" value="0"></td>
        <td><input type="number" class="agrietadas" value="0"></td>
        <td><input type="number" class="extranos" value="0"></td>
        <td><input type="number" class="agua" value="0"></td>
        <td class="estropeadas">0</td>

        <td>
            <input type="number" class="blancas1" value="0" style="width:45px"> /
            <input type="number" class="blancas2" value="0" style="width:45px">
        </td>

        <td>
            <input type="number" class="negras1" value="0" style="width:45px"> /
            <input type="number" class="negras2" value="0" style="width:45px">
        </td>

        <td class="totalOK">0</td>
        <td><input type="time" class="hora"></td>
    `;

    tbody.appendChild(row);

    row.querySelectorAll("input").forEach(input => {
        input.addEventListener("input", () => calculateRow(row));
    });

    calculateRow(row);
    calculateTotals();
}

function calculateRow(row) {
    let inicial = parseInt(row.querySelector(".inicial").value) || 0;
    let rotas = parseInt(row.querySelector(".rotas").value) || 0;
    let agrietadas = parseInt(row.querySelector(".agrietadas").value) || 0;
    let extranos = parseInt(row.querySelector(".extranos").value) || 0;
    let agua = parseInt(row.querySelector(".agua").value) || 0;

    let blancas1 = parseInt(row.querySelector(".blancas1").value) || 0;
    let negras1 = parseInt(row.querySelector(".negras1").value) || 0;

    let blancas2 = parseInt(row.querySelector(".blancas2").value) || 0;
    let negras2 = parseInt(row.querySelector(".negras2").value) || 0;

    let totalEstropeadas = rotas + agrietadas + extranos + agua;
    row.querySelector(".estropeadas").textContent = totalEstropeadas;

    let totalBlancas = (blancas1 >= blancas2) ? blancas2 : console.log('la cantidad de tartas rechazadas la segunda vez no puede ser mayor a la cantidad rechazadas la prkmera vez');
    let totalNegras = (negras1 >= negras2) ? negras2 : console.log('la cantidad de tartas rechazadas la segunda vez no puede ser mayor a la cantidad rechazadas la prkmera vez');

    // total OK = inicial - estropeadas - primera pasada de negras y blancas
    let totalOK = inicial - totalEstropeadas - totalBlancas - totalNegras;
    if (totalOK < 0) totalOK = 0;
    row.querySelector(".totalOK").textContent = totalOK;

    calculateTotals();
}

function calculateTotals() {
    let sum = (selector) =>
        [...document.querySelectorAll(selector)]
        .reduce((acc, el) => acc + (parseInt(el.value || el.textContent) || 0), 0);

    document.getElementById("totalIniciales").textContent = sum(".inicial");
    document.getElementById("totalRotas").textContent = sum(".rotas");
    document.getElementById("totalAgrietadas").textContent = sum(".agrietadas");
    document.getElementById("totalExtraños").textContent = sum(".extranos");
    document.getElementById("totalAgua").textContent = sum(".agua");
    document.getElementById("totalEstropeadas").textContent = sum(".estropeadas");
    document.getElementById("totalBlancas").textContent = sum(".blancas1") + sum(".blancas2");
    document.getElementById("totalNegras").textContent = sum(".negras1") + sum(".negras2");
    document.getElementById("totalOK").textContent = sum(".totalOK");
}
});