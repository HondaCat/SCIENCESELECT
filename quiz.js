const quizData = `問題文,選択肢1,選択肢2,選択肢3,選択肢4,正解番号
ミトコンドリアの主な役割はどれか？,ATPの産生（酸化的リン酸化）,タンパク質の翻訳,DNAの複製,脂質の分解のみ,1
減数分裂で起こり、遺伝的多様性を増加させる現象は？,組換え（交差）,中心体形成,細胞質分裂,核膜再生,1
DNAからRNAへの情報転写を指す用語は？,トランスレーション,トランスクリプション,レプリケーション,フォールディング,2
ヒトで血液を心臓から体全体へ送り出す主な血管は？,肺静脈,大動脈,門脈,冠静脈,2
グルコース1分子の解糖系で直接生成されるATPの純獲得数は？,1分子,2分子,4分子,8分子,2
タンパク質の一次構造を決定する結合は？,水素結合,イオン結合,ペプチド結合,疎水結合,3
生態系で一次生産者に該当するのは？,植物プランクトン,草食動物,肉食動物,分解者,1
ダーウィンの進化論で進化の主要な原動力とされるものは？,獲得形質の遺伝,自然選択,突然変異の排除,人工淘汰のみ,2
メンデルの法則で、互いに独立な遺伝子が配偶子形成時に独立して分離することを何という？,優性の法則,分離の法則,独立の法則,連鎖の法則,3
原核生物に存在しない細胞小器官は？,核,リボソーム,細胞膜,細胞壁,1
光合成の明反応が主に起こる場所はどこか？,葉緑体ストロマ,葉緑体チラコイド膜,細胞質,ミトコンドリア内膜,2
ホルモンのうち、血糖値を下げる働きがあるのは？,グルカゴン,アドレナリン,インスリン,コルチゾール,3
PCR法でDNAを複製する際に耐熱性DNAポリメラーゼとして典型的に用いられるのは？,タック（Taq）ポリメラーゼ,RNAポリメラーゼ,DNAリガーゼ,ヘリカーゼ,1
生体膜の基本構造モデルとして最も広く受け入れられているのは？,単層脂質モデル,流動モザイクモデル,格子モデル,固定モザイクモデル,2
ヒトの染色体数（体細胞、2n）はいくつか？,44,46,48,23,2`;

const rows = quizData.trim().split('\n').slice(1);
const quizArray = rows.map(row => {
    const columns = row.split(',');
    return {
        question: columns[0],
        options: [columns[1], columns[2], columns[3], columns[4]],
        answer: parseInt(columns[5], 10)
    };
});

const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');
const scoreElement = document.getElementById('score');
const retryBtn = document.getElementById('retry-btn');
const quizContainer = document.getElementById('quiz-container');

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    nextBtn.textContent = '次の問題へ';
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = quizArray[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.dataset.index = index + 1;
        button.addEventListener('click', selectOption);
        optionsElement.appendChild(button);
    });
}

function resetState() {
    while (optionsElement.firstChild) {
        optionsElement.removeChild(optionsElement.firstChild);
    }
    nextBtn.style.display = 'none';
    selectedOption = null;
}

function selectOption(e) {
    if (selectedOption) return;

    selectedOption = e.target;
    const selectedAnswer = parseInt(selectedOption.dataset.index);
    const correctAnswer = quizArray[currentQuestionIndex].answer;

    if (selectedAnswer === correctAnswer) {
        score++;
        selectedOption.classList.add('correct');
    } else {
        selectedOption.classList.add('incorrect');
        // Show correct answer
        Array.from(optionsElement.children).forEach(button => {
            if (parseInt(button.dataset.index) === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }

    Array.from(optionsElement.children).forEach(button => {
        button.disabled = true;
    });

    if (quizArray.length > currentQuestionIndex + 1) {
        nextBtn.style.display = 'block';
    } else {
        nextBtn.textContent = '結果を見る';
        nextBtn.style.display = 'block';
    }
}

function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizArray.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    scoreElement.textContent = score;
}

nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < quizArray.length) {
        showNextQuestion();
    }
});

retryBtn.addEventListener('click', startQuiz);

startQuiz();
