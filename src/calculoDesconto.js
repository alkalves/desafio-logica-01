function valorCompraInicial (valor1) {
    //Recebe o valor da compra
    const resultado = valor1;
    return resultado;
}

function valorDesconto (valor2) {
    //Recebe o valor do desconto
    const resultado = valor2;
    return resultado;
}

function valorCompraFinal (valor1,valor2) {
    //Recebe o valor da compra
    const resultadoValorCompraInicial = valorCompraInicial(valor1);

    //Recebe o valor do desconto
    const resultadoValorDesconto = valorDesconto(valor2);

    //Faz o cálculo do valor final
    const resultadoValorCompraFinal = resultadoValorCompraInicial - resultadoValorDesconto;

    return resultadoValorCompraFinal;

}

module.exports = {
    valorCompraInicial,
    valorDesconto,
    valorCompraFinal
}