const alvo = document.getElementById('alvo'); //Seleciona o botão alvo no DOM
let cont = 0; //Contador de acertos iniciando em 0 
let contErros = -1; //Contador de erros iniciando em -1
let timeoutId; //Armazena o ID do temporizador para poder cancelar

function comecar() {
    const main = document.getElementById('main'); //Seleciona o elemento princiapl 
    main.classList.add('removerMain'); //Esconde o main
    alvo.classList.add('aparecerAlvo'); //Mostra o alvo na tela

    mudandoAlvoDeLugar(); //Muda o alvo para uma posição aleatória 

    //Mostra os contadores de erro e acertos
    document.getElementById('cont').classList.add('aparecerCont');
    document.getElementById('contErros').classList.add('aparecerCont');
    document.body.classList.add('aparecerCont'); //Muda o cursor para crosshair
    startTimeout(); //Incia o temporizador para o próximo alvo 
}

function mira() {
    mudandoAlvoDeLugar(); //Muda o alvo para outra posição
    cont++; //Adiciona contador de acertos
    document.getElementById('cont').innerText = 'Acertos: ' + cont; //Atualiza o texto na tela
    contErros--; //Diminui o contador de erros

    resetarAnimacao(); //Reseta a animação do alvo para reiniciar o efeito visual 
    startTimeout(); //Reinicia o temporizador 
}

function errou() {
    contErros++;  
    document.getElementById('contErros').innerText = 'Erros: ' + contErros; 

    resetarAnimacao();
    mudandoAlvoDeLugar();
    startTimeout();
}

function aparecerAlvo() {
    resetarAnimacao();
    mudandoAlvoDeLugar();

    contErros++;
    document.getElementById('contErros').innerText = 'Erros: ' + contErros;
    startTimeout();
}

function startTimeout() {
    clearTimeout(timeoutId); //Cancela o temporizador anterior, se houver
    timeoutId = setTimeout(aparecerAlvo, 3000); //Define um temporizador para 3 segundos que chama aparecerAlvo
}

function resetarAnimacao() {
    alvo.style.animation = 'none'; // Remove a animação para reiniciar
    alvo.offsetHeight; //Força reflow para reiniciar a animação
    alvo.offsetWidth; 
    alvo.style.animation = null; //Restaura a animação
}

function mudandoAlvoDeLugar() {
    //Calcula posições aleatórias para o alvo
    const posicaoTop = Math.random() * (window.innerHeight - alvo.offsetHeight);
    const posicaoLeft = Math.random() * (window.innerWidth - alvo.offsetWidth);

    // Aplica as posições calculadas no estilo do alvo
    alvo.style.top = posicaoTop + 'px';
    alvo.style.left = posicaoLeft + 'px';
}
