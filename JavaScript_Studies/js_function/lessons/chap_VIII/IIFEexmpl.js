//Teste de uma função imediatamanete invocada

//sintaxe antiga
(function(){
    console.log('Excução de IIFE');
    
})();

//forma moderna
((nome) =>{
    console.log(`Olá ${nome}`);
    
})('Santos Edurado')