/*const nota1 = 8;
const nota2 = 9;

const media = (nota1 + nota2) / 2;

if (media >= 5) {
    console.log("Aprovado");
} else {
    console.log("Reprovado");
}

console.log ("Média:" + media.toFixed(2) );*/

//nota da 1º prova (nesse exemplo, para 3 alunos)
let av1 = [5.5, 7.5, 9.0];
//nota da 2º prova (nesse exemplo, para 3 alunos)
let av2 = [3.5, 6.0, 10];
//armanezando as médias
let resultadoFinal = [];

//calculando as médias - fixando em 2 casas decimais
for (let i = 0; i < av1.length; i++) {
    let mediaFinal = (av1[i] + av2[i]) / 2;
    
    mediaFinal = parseFloat(mediaFinal.toFixed(2));
//aramazenando a média    
    resultadoFinal.push(mediaFinal);
//verificação do critério de aprovação (média > 5.0)
    if (mediaFinal > 5) {
        document.write(`Média: ${mediaFinal} - Aprovado<br>`);
    } else {  
        document.write(`Média: ${mediaFinal} - Reprovado<br>`);
    }

}

//ordenando em ordem crescente (método bolha)
function bubbleSort(vetor) {
    let n = vetor.length;
    for (let i = 0; i < n; i++) {
        let trocado = false;
        for (let j = 0; j < n - i - 1; j++) {
            if (vetor[j] > vetor[j + 1]) {
                let temp = vetor[j];
                vetor[j] = vetor[j + 1];
                vetor[j + 1] = temp;
                trocado = true;
            }
        }
        if (!trocado) break;
    }
    return vetor;
}
//aplicando bubbleSort
let mediasCrescentes = bubbleSort(resultadoFinal);

//mostrando as médias em ordem crescente
document.write(`<br><b>Média em Ordem Crescente:</b> ${mediasCrescentes.join(" | ")}`);


console.log(resultadoFinal);