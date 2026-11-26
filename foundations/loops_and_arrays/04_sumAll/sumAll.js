const sumAll = function(inicio, fim) {
    if (typeof inicio !== "number" || !Number.isInteger (inicio) || inicio < 0){
        return "ERROR";
    }
    if (typeof fim !== "number" || !Number.isInteger(fim) || fim < 0){
        return "ERROR";
    }
    let menor = Math.min(inicio, fim);
    let maior = Math.max(inicio, fim);
    let soma = 0;
    for(let i = menor; i<=maior; i++){
        soma = soma + i;
    }
    return soma;
};

// Do not edit below this line
module.exports = sumAll;
