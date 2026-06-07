document.addEventListener('DOMContentLoaded', function() {

    const btnTema = document.getElementById('btn-tema');
    if (btnTema) {
        btnTema.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                btnTema.textContent = '☀️ Modo Claro';
                btnTema.className = 'btn btn-sm btn-outline-warning fw-bold';
            } else {
                btnTema.textContent = '🌙 Modo Escuro';
                btnTema.className = 'btn btn-sm btn-outline-light fw-bold';
            }
        });
    }

    const btnVerMais = document.getElementById('btn-ver-mais');
    const itensExtras = document.querySelectorAll('.item-extra');
    if (btnVerMais) {
        btnVerMais.addEventListener('click', function() {
            itensExtras.forEach(item => {
                item.classList.toggle('d-none');
            });
            if (btnVerMais.textContent === 'Ver Mais Curiosidades') {
                btnVerMais.textContent = 'Ver Menos';
            } else {
                btnVerMais.textContent = 'Ver Mais Curiosidades';
            }
        });
    }

    const perguntas = [
        {
            pergunta: "Quanto tempo vive, em média, uma abelha operária?",
            opcoes: ["2 a 5 anos", "45 dias", "Algumas semanas"],
            correta: 1
        },
        {
            pergunta: "Aproximadamente, quantas espécies de abelhas existem no mundo?",
            opcoes: ["Mais de 20.000", "Cerca de 5.000", "Menos de 1.000"],
            correta: 0
        },
        {
            pergunta: "Como as abelhas se comunicam para indicar onde há comida?",
            opcoes: ["Através de sons agudos", "Através de 'danças'", "Deixando um rastro de mel"],
            correta: 1
        }
    ];

    let indicePerguntaAtual = 0;
    let acertos = 0;

    const elementoPergunta = document.getElementById('texto-pergunta');
    const containerOpcoes = document.getElementById('opcoes-quiz');
    const containerPergunta = document.getElementById('container-pergunta');
    const containerResultado = document.getElementById('resultado-final-quiz');
    const elementoScore = document.getElementById('texto-score');
    const elementoFeedback = document.getElementById('feedback-score');
    const btnReiniciar = document.getElementById('btn-reiniciar-quiz');

    function carregarPergunta() {
        if (!elementoPergunta || !containerOpcoes) return;
        
        containerOpcoes.innerHTML = '';
        
        
        const dadosAtuais = perguntas[indicePerguntaAtual];
        elementoPergunta.textContent = dadosAtuais.pergunta;

 
        dadosAtuais.opcoes.forEach((opcao, index) => {
            const botao = document.createElement('button');
            botao.textContent = opcao;
            botao.className = 'btn btn-outline-dark opcao-quiz fw-semibold py-2';
            botao.addEventListener('click', () => verificarResposta(index));
            containerOpcoes.appendChild(botao);
        });
    }

    function verificarResposta(indiceSelecionado) {
        const dadosAtuais = perguntas[indicePerguntaAtual];
        
        if (indiceSelecionado === dadosAtuais.correta) {
            acertos++;
        }

  
        indicePerguntaAtual++;
        if (indicePerguntaAtual < perguntas.length) {
            carregarPergunta();
        } else {
            mostrarScoreFinal();
        }
    }

    function mostrarScoreFinal() {
        containerPergunta.classList.add('d-none');
        containerResultado.classList.remove('d-none');
        
        elementoScore.textContent = `Você acertou ${acertos} de ${perguntas.length} perguntas.`;
    
        if (acertos === perguntas.length) {
            elementoFeedback.className = "alert alert-success fw-bold m-0";
            elementoFeedback.textContent = "Excelente! 👑 Você é um mestre da apicultura!";
        } else if (acertos > 0) {
            elementoFeedback.className = "alert alert-warning fw-bold m-0";
            elementoFeedback.textContent = "Bom trabalho! 🍯 Mas dá para melhorar, revise o conteúdo e tente de novo.";
        } else {
            elementoFeedback.className = "alert alert-danger fw-bold m-0";
            elementoFeedback.textContent = "Xi... ❌ Você errou todas. Dê uma lida na seção de Curiosidades e tente de novo!";
        }
    }

    if (btnReiniciar) {
        btnReiniciar.addEventListener('click', () => {
            indicePerguntaAtual = 0;
            acertos = 0;
            containerResultado.classList.add('d-none');
            containerPergunta.classList.remove('d-none');
            carregarPergunta();
        });
    }

    carregarPergunta();

    const form = document.getElementById('form-contato');
    const msgSucesso = document.getElementById('mensagem-sucesso');
    const nomeInput = document.getElementById('nome');

    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const primeiroNome = nomeInput.value.split(' ')[0];
            form.classList.add('d-none');
            msgSucesso.innerHTML = `
                <div class="alert alert-success text-center border-0 shadow-sm p-4" role="alert">
                    <h4 class="alert-heading fw-bold">Obrigado, ${primeiroNome}! 🍯</h4>
                    <p class="mb-0">Sua mensagem foi enviada com sucesso para a nossa colmeia.</p>
                </div>
            `;
        });
    }
});