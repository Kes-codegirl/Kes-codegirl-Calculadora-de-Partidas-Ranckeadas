function CalcularNivel(Vitorias, Derrotas) {
    let SaldoDeVitorias = Vitorias - Derrotas;
    let nivel = ""; 

    if (SaldoDeVitorias <= 10) {
        nivel = "Ferro";
    } else if (SaldoDeVitorias >= 11 && SaldoDeVitorias <= 20) {
        nivel = "Bronze";
    } else if (SaldoDeVitorias >= 21 && SaldoDeVitorias <= 50) {
        nivel = "Prata";
    } else if (SaldoDeVitorias >= 51 && SaldoDeVitorias <= 80) {
        nivel = "Ouro";
    } else if (SaldoDeVitorias >= 81 && SaldoDeVitorias <= 90) {
        nivel = "Diamante";
    } else if (SaldoDeVitorias >= 91 && SaldoDeVitorias <= 100) {
        nivel = "Lendário";
    }
    else if (SaldoDeVitorias > 101) {
        nivel = "Imortal";
    }


    return(`O Heroi tem saldo de ${SaldoDeVitorias} 
    está no nivel de ${nivel}`);
}
let resultado = CalcularNivel(25, 5);
console.log(resultado);

    let listaDeVitorias = [15, 55, 105];
    let listaDeDerrotas = [5, 10, 20];
console.log("INICIANDO CALCULADORA DE NIVEIS");


for (let i = 0; i < listaDeVitorias.length; i++) {
    

    let resultado = 
    CalcularNivel(listaDeVitorias[i], listaDeDerrotas[i]);
    console.log(resultado);
}
console.log("FIM DA CALCULADORA DE NIVEIS");