const questions = [
  {
    question: "Como você preferiria passar a sua noite?",
    answers: [
      "Espreitando nas sombras",
      "Planeando esqumas elaborados",
      "Assombrando os sonhos das pessoas",
      "Perseguindo pela floresta"
    ]
  },
  {
    question: "Escolha uma dessas armas:",
    answers: [
      "Minhas prórias mãos",
      "Algo afiado",
      "Poderes sobrenaturais",
      "Tudo que estiver perto"
    ]
  },
  {
    question: "Qual seria sua motivação?",
    answers: [
      "Vingança",
      "Pura maldade",
      "Apenas por diversão",
      "Traumas de infância"
    ]
  },
  {
    question: "Escolha um local:",
    answers: [
      "Acampamento de verão abandonado",
      "Bairro suburbano",
      "Reino dos sonhos",
      "Cemitério"
    ]
  },
  {
    question: "Escolha um momento para atacar:",
    answers: [
      "De noite",
      "Quando eles menos esperarem",
      "Em seus sonhos",
      "Em um feriado"
    ]
  },
  {
    question: "Escolha uma máscara:",
    answers: [
      "Máscara de hóquei",
      "Rosto branco sem expressão",
      "Rosto com cicatrizes",
      "Não preciso de máscara"
    ]
  },
  {
    question: "Qual é o seu gênero musical favorito?",
    answers: [
      "Rock/Metal",
      "Clássica",
      "Pop",
      "Outro"
    ]
  },
  {
    question: "Escolha uma fraqueza:",
    answers: [
      "Água",
      "Conexões familiares",
      "Luz do sol",
      "Símbolos religiosos"
    ]
  },
  {
    question: "Escolha um superpoder:",
    answers: [
      "Imortalidade",
      "Mudar de forma",
      "Manipular sonhos",
      "Poder se teletransportar"
    ]
  },
  {
    question: "Escolha um estilo de frase de efeito:",
    answers: [
      "Silencioso, mas mortal",
      "Frases espirituosas",
      "Canções de ninar",
      "Avisos ameaçadores"
    ]
  }
];

const characters = {
  'Jason Voorhees': { points: 0, description: "Você é a força imparável de Crystal Lake! Silencioso, brutal e incrívelmente persistente." },
  'Michael Myers': { points: 0, description: "A personificação do puro mal, você é o perseguidor silencioso de Haddonfield." },
  'Freddy Krueger': { points: 0, description: "Um brincalhão que vive em pesadelos e tem um senso de humor sombrio." },
  'Ghostface': { points: 0, description: "Inteligente, estratégico e sempre um passo à frente de suas vítimas." },
  'Pennywise': { points: 0, description: "Uma entidade que muda de forma e se alimenta do próprio medo" },
  'Candyman': { points: 0, description: "Uma figura trágica que se tornou um assassino sobrenatural com uma presença assustadora" },
  'Pinhead': { points: 0, description: "Um explorador elegante, mas brutal, da dor e do prazer." },
  'Leatherface (O Massacre da Serra Elétrica)': { points: 0, description: "Uma força da natureza empunhando uma motosserra com valores familiares." },
  'Chucky': { points: 0, description: "Pequeno em estatura, mas grande em atitude e assassinato." },
  'Babadook': { points: 0, description: "Uma manifestação de tristeza e trauma da qual não há como escapar." }
};

let currentQuestion = 0;

function displayQuestion() {
  const quizDiv = document.getElementById('quiz');
  const question = questions[currentQuestion];

  let html = `<div class="question active">
    <h2>Question ${currentQuestion + 1}:</h2>
    <h3>${question.question}</h3>
    <div class="answers">`;

  question.answers.forEach((answer, index) => {
    html += `<button onclick="selectAnswer(${index})">${answer}</button>`;
  });

  html += '</div></div>';
  quizDiv.innerHTML = html;

  // Update progress bar
  const progress = document.querySelector('.progress');
  progress.style.width = `${(currentQuestion / questions.length) * 100}%`;
}

function selectAnswer(answerIndex) {
  // Update character points based on answer
  switch (answerIndex) {
    case 0:
      characters['Jason Voorhees'].points += 2;
      characters['Michael Myers'].points += 1;
      break;
    case 1:
      characters['Ghostface'].points += 2;
      characters['Chucky'].points += 1;
      break;
    case 2:
      characters['Freddy Krueger'].points += 2;
      characters['Pennywise'].points += 1;
      break;
    case 3:
      characters['Leatherface (O Massacre da Serra Elétrica)'].points += 2;
      characters['Babadook'].points += 1;
      break;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    displayQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const quizDiv = document.getElementById('quiz');
  const resultDiv = document.getElementById('result');
  quizDiv.style.display = 'none';
  resultDiv.style.display = 'block';

  // Find character with highest points
  let maxPoints = 0;
  let resultCharacter = '';

  for (let character in characters) {
    if (characters[character].points > maxPoints) {
      maxPoints = characters[character].points;
      resultCharacter = character;
    }
  }

  resultDiv.innerHTML = `
    <h2>Você é:</h2>
    <h1>${resultCharacter}</h1>
    <p>${characters[resultCharacter].description}</p>
    <button onclick="restartQuiz()">Fazer o quiz novamente</button>
  `;
}

function restartQuiz() {
  currentQuestion = 0;
  for (let character in characters) {
    characters[character].points = 0;
  }
  const quizDiv = document.getElementById('quiz');
  const resultDiv = document.getElementById('result');
  quizDiv.style.display = 'block';
  resultDiv.style.display = 'none';
  displayQuestion();
}

// Start the quiz
displayQuestion();
