//Exemplo de recursividade

const contarNums = (num) =>{
    if(num <= 0){
        console.log(`Contando número`);
        return;
    }
    console.log(`Contando os números ${num}`);
    contarNums(--num)
}
contarNums(3)

