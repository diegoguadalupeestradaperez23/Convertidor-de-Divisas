class Convertidor {
  constructor(pesos) {
    this.pesos = pesos;
    this.tasas = {
      dolar: 0.055,
      euro: 0.050,
      yen: 8.12,
      libra: 0.043
    };
  }

  convertir() {
    return {
      dolar: this.pesos * this.tasas.dolar,
      euro: this.pesos * this.tasas.euro,
      yen: this.pesos * this.tasas.yen,
      libra: this.pesos * this.tasas.libra
    };
  }
}

document.getElementById("convertir").addEventListener("click", () => {
  const cantidad = parseFloat(document.getElementById("cantidad").value);
  const resultadosDiv = document.getElementById("resultados");

  if (isNaN(cantidad) || cantidad <= 0) {
    resultadosDiv.innerHTML = " Ingresa una cantidad";
    return;
  }

  const conv = new Convertidor(cantidad);
  const res = conv.convertir();

 


resultadosDiv.innerHTML = `
  <p><img src="images/OIP.webp" width="25"> Dólares: $${res.dolar.toFixed(2)}</p>
  <p><img src="images/R.png" width="25"> Euros: €${res.euro.toFixed(2)}</p>
  <p><img src="images/OIP (1).webp" width="25"> Yenes: ¥${res.yen.toFixed(2)}</p>
  <p><img src="images/yo.webp" width="25"> Libras: £${res.libra.toFixed(2)}</p>
`;

});
