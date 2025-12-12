const tabla = document.getElementById("tabla");

// Totales diarios
let totalRotas = 0;
let totalAgrietadas = 0;
let totalCuerpos = 0;
let totalAgua = 0;
let totalEstropeadasDiario = 0;

let totalBlancas1 = 0;
let totalBlancas2 = 0;
let totalNegras1 = 0;
let totalNegras2 = 0;

let totalOkDiario = 0;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // A) Defectos
  const rotasNum = Number(rotas.value);
  const agrietadasNum = Number(agrietadas.value);
  const cuerposNum = Number(cuerpos.value);
  const aguaNum = Number(agua.value);

  const totalEstropeadas =
    rotasNum + agrietadasNum + cuerposNum + aguaNum;

  // B) Rechazos visor
  const blancas_1 = Number(blancas1.value);
  const blancas_2 = Number(blancas2.value);

  const negras_1 = Number(negras1.value);
  const negras_2 = Number(negras2.value);

  // C) OK final
  const totalOK = 224 - totalEstropeadas - blancas_2 - negras_2;

  const hora = new Date().toLocaleTimeString();

  agregarFila({
    hora,
    rotasNum,
    agrietadasNum,
    cuerposNum,
    aguaNum,
    totalEstropeadas,
    blancas_1,
    blancas_2,
    negras_1,
    negras_2,
    totalOK
  });

  actualizarTotales({
    rotasNum,
    agrietadasNum,
    cuerposNum,
    aguaNum,
    totalEstropeadas,
    blancas_1,
    blancas_2,
    negras_1,
    negras_2,
    totalOK
  });
});

function agregarFila(r) {
  tabla.innerHTML += `
    <tr>
      <td>${r.hora}</td>
      <td>${r.rotasNum}</td>
      <td>${r.agrietadasNum}</td>
      <td>${r.cuerposNum}</td>
      <td>${r.aguaNum}</td>
      <td>${r.totalEstropeadas}</td>
      <td>${r.blancas_1} / ${r.blancas_2}</td>
      <td>${r.negras_1} / ${r.negras_2}</td>
      <td>${r.totalOK}</td>
    </tr>
  `;
}

function actualizarTotales(r) {
  totalRotas += r.rotasNum;
  totalAgrietadas += r.agrietadasNum;
  totalCuerpos += r.cuerposNum;
  totalAgua += r.aguaNum;
  totalEstropeadasDiario += r.totalEstropeadas;

  totalBlancas1 += r.blancas_1;
  totalBlancas2 += r.blancas_2;

  totalNegras1 += r.negras_1;
  totalNegras2 += r.negras_2;

  totalOkDiario += r.totalOK;

  document.getElementById("tRotas").textContent = totalRotas;
  document.getElementById("tAgrietadas").textContent = totalAgrietadas;
  document.getElementById("tCuerpos").textContent = totalCuerpos;
  document.getElementById("tAgua").textContent = totalAgua;
  document.getElementById("tEstropeadas").textContent = totalEstropeadasDiario;
  document.getElementById("tBlancas").textContent = `${totalBlancas1} / ${totalBlancas2}`;
  document.getElementById("tNegras").textContent = `${totalNegras1} / ${totalNegras2}`;
  document.getElementById("tOk").textContent = totalOkDiario;
}
