document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const startQuizBtn = document.getElementById('start-quiz-btn');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedback = document.getElementById('feedback');
    const nextQuestionBtn = document.getElementById('next-question-btn');
    const submitQuizBtn = document.getElementById('submit-quiz-btn');
    const resultModal = document.getElementById('result-modal');
    const resultTitle = document.getElementById('result-title');
    const resultDescription = document.getElementById('result-description');
    const resultImage = document.getElementById('result-image');
    const restartQuizBtn = document.getElementById('restart-quiz-btn');

    const quizData = [
        { question: "Qual foi o primeiro produto explorado pelos portugueses ao chegarem ao Brasil em 1500?", options: ["Café", "Ouro", "Pau-brasil", "Cana-de-açúcar"], correct: 2, explanation: "O pau-brasil foi o primeiro ciclo econômico (1500-1530)." },
        { question: "Qual ciclo econômico é conhecido como o 'ouro branco' do Brasil colonial?", options: ["Pau-brasil", "Cana-de-açúcar", "Ouro", "Café"], correct: 1, explanation: "A cana-de-açúcar era chamada de 'ouro branco' pela riqueza gerada." },
        { question: "Em que século o ciclo do café atingiu seu auge no Brasil?", options: ["XVI", "XVII", "XVIII", "XIX"], correct: 3, explanation: "Século XIX, com o Brasil como maior produtor mundial." },
        { question: "Qual região brasileira foi o principal centro do ciclo da cana-de-açúcar?", options: ["Sudeste", "Nordeste", "Centro-Oeste", "Sul"], correct: 1, explanation: "Nordeste (Pernambuco e Bahia)." },
        { question: "O ciclo do ouro foi descoberto principalmente em qual atual estado brasileiro?", options: ["São Paulo", "Bahia", "Minas Gerais", "Rio de Janeiro"], correct: 2, explanation: "Minas Gerais, no final do século XVII." },
        { question: "Qual ciclo econômico veio imediatamente após o declínio da cana-de-açúcar no século XVIII?", options: ["Café", "Ouro", "Pau-brasil", "Borracha"], correct: 1, explanation: "Ouro (resposta correta)." },
        { question: "O Tratado de Methuen (1703) beneficiou principalmente qual ciclo econômico brasileiro?", options: ["Pau-brasil", "Cana-de-açúcar", "Ouro", "Café"], correct: 2, explanation: "Ouro, facilitando trocas com Portugal/Inglaterra." },
        { question: "A 'Política do Café com Leite' está relacionada a qual ciclo?", options: ["Cana-de-açúcar", "Ouro", "Café", "Drogas do sertão"], correct: 2, explanation: "Café (alternância SP/MG)." },
        { question: "Qual produto do ciclo das 'drogas do sertão' era usado para fazer chocolate?", options: ["Erva-mate", "Cacau", "Couro", "Tabaco"], correct: 1, explanation: "Cacau." },
        { question: "Qual ciclo econômico foi responsável pela maior migração de portugueses para o Brasil no século XVIII?", options: ["Cana-de-açúcar", "Pau-brasil", "Ouro", "Café"], correct: 2, explanation: "Ouro (febre do ouro)." }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;

    function renderQuestion() {
        const q = quizData[currentQuestionIndex];
        questionText.textContent = q.question;
        optionsContainer.innerHTML = '';
        feedback.textContent = '';
        selectedOption = null;
        nextQuestionBtn.disabled = true;

        if (currentQuestionIndex === quizData.length - 1) {
            nextQuestionBtn.style.display = 'none';
            submitQuizBtn.style.display = 'block';
        } else {
            nextQuestionBtn.style.display = 'block';
            submitQuizBtn.style.display = 'none';
        }

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.classList.add('option-button');
            btn.textContent = opt;
            btn.addEventListener('click', () => selectAnswer(btn, index));
            optionsContainer.appendChild(btn);
        });
    }

    function selectAnswer(btn, index) {
        document.querySelectorAll('.option-button').forEach(b => b.classList.remove('selected', 'correct', 'incorrect'));
        btn.classList.add('selected');
        selectedOption = index;
        nextQuestionBtn.disabled = false;
        submitQuizBtn.disabled = false;

        const q = quizData[currentQuestionIndex];
        if (index === q.correct) {
            btn.classList.add('correct');
            feedback.textContent = "✅ Correto! " + q.explanation;
            feedback.className = 'correct';
        } else {
            btn.classList.add('incorrect');
            feedback.textContent = "❌ Errado! Resposta correta: " + q.options[q.correct] + ". " + q.explanation;
            feedback.className = 'incorrect';
        }
    }

    function nextQuestion() {
        if (selectedOption === quizData[currentQuestionIndex].correct) score++;
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) renderQuestion();
    }

    function showResult() {
        const wrong = quizData.length - score;
        let msg = `Você acertou ${score} de ${quizData.length} perguntas! (${Math.round((score / quizData.length) * 100)}%)\n\n`;
        if (score === quizData.length) msg += "🏆 Perfeito! Você domina os ciclos econômicos!";
        else if (score >= 7) msg += "⭐ Excelente! Muito bom conhecimento.";
        else if (score >= 5) msg += "👍 Bom! Continue estudando.";
        else msg += "📚 Estude mais! Os ciclos são importantes para entender a história do Brasil.";

        resultDescription.textContent = msg;
        resultModal.style.display = 'flex';
    }

    function restartQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        resultModal.style.display = 'none';
        startScreen.classList.add('active');
        quizScreen.classList.remove('active');
    }

    startQuizBtn.addEventListener('click', () => {
        startScreen.classList.remove('active');
        quizScreen.classList.add('active');
        renderQuestion();
    });

    nextQuestionBtn.addEventListener('click', () => {
        if (selectedOption === quizData[currentQuestionIndex].correct) score++;
        nextQuestion();
    });

    submitQuizBtn.addEventListener('click', () => {
        if (selectedOption === quizData[currentQuestionIndex].correct) score++;
        showResult();
    });

    restartQuizBtn.addEventListener('click', restartQuiz);
});