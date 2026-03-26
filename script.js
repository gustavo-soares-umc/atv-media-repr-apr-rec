function mediaEscolar() {
  const n1 = document.getElementById("num1").value;
  const n2 = document.getElementById("num2").value;
  const n3 = document.getElementById("num3").value;
  const campoResultado = document.getElementById("resultado");

  if (n1 === "" || n2 === "" || n3 === "") {
    campoResultado.innerText = "Erro: Preencha todas as três notas!";
    campoResultado.style.color = "orange";
    return;
  }

  const nota1 = parseFloat(n1);
  const nota2 = parseFloat(n2);
  const nota3 = parseFloat(n3);

  if (
    nota1 < 0 ||
    nota1 > 10 ||
    nota2 < 0 ||
    nota2 > 10 ||
    nota3 < 0 ||
    nota3 > 10
  ) {
    campoResultado.innerText = "Erro: As notas devem estar entre 0 e 10.";
    campoResultado.style.color = "orange";
    return;
  }

  const media = (nota1 + nota2 + nota3) / 3;
  const mediaFormatada = media.toFixed(1);

  if (media >= 7) {
    campoResultado.innerText = `Aprovado! Média: ${mediaFormatada}`;
    campoResultado.style.color = "green";
  } else if (media >= 5 && media < 7) {
    campoResultado.innerText = `Recuperação. Média: ${mediaFormatada}`;
    campoResultado.style.color = "blue";
  } else {
    campoResultado.innerText = `Reprovado. Média: ${mediaFormatada}`;
    campoResultado.style.color = "red";
  }
}
