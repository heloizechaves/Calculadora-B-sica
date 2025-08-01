function calcularSoma() {
    const n1 = Number(document.getElementById("numero1").value);
    const n2 = Number(document.getElementById("numero2").value);
    const soma = n1 + n2;
    document.getElementById("resultado").textContent = "A soma é: " + soma;
    }
    
    function calcularSubtracao() {
    const n1 = Number(document.getElementById("numero1").value);
    const n2 = Number(document.getElementById("numero2").value);
    const subtracao = n1 - n2;
    document.getElementById("resultado").textContent = "A subtração é: " + subtracao;
    }
    
    function calcularMultiplicacao() {
    const n1 = Number(document.getElementById("numero1").value);
    const n2 = Number(document.getElementById("numero2").value);
    const multiplicacao = n1 * n2;
    document.getElementById("resultado").textContent = "A multiplicação é: " + multiplicacao;
    }
    
    function calcularDivisao() {
    const n1 = Number(document.getElementById("numero1").value);
    const n2 = Number(document.getElementById("numero2").value);
    
    if (n2 === 0) {
    document.getElementById("resultado").textContent = "Não é possível dividir por zero.";
    } else {
    const divisao = n1 / n2;
    document.getElementById("resultado").textContent = "A divisão é: " + divisao;
    }
    }

