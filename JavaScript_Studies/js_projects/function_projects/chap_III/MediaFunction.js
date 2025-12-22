const mediaFunction = (n1,n2,n3) =>{
    console.log('Resultado da Média:');

    if((n1 > 20 || n1 < 0) || (n2 > 20 || n2 < 0) || (n3 > 20 || n3 < 0)){
        console.log('Erro! insira um valor válido!');
        
    } else{
        return (n1 + n2 + n3) / 3
    }
    
}


console.log(mediaFunction(1,0,20));
