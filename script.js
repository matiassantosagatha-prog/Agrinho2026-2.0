// Recursos iniciais do jogador
let money = 100;
let food = 0;
let sustainability = 100;
let currentTool = 'plant';

// Estado de cada canteiro (vazio, plantado, pronto)
const plots = Array(9).fill('empty'); 

const gridElement = document.getElementById('farm-grid');
const moneyElement = document.getElementById('money');
const foodElement = document.getElementById('food');
const sustElement = document.getElementById('sust');
const msgElement = document.getElementById('msg');

// Inicializa os 9 canteiros na tela
function createGrid() {
    gridElement.innerHTML = '';
    plots.forEach((state, index) => {
        const plot = document.createElement('div');
        plot.classList.add('plot');
        plot.dataset.index = index;
        
        // Define o emoji visual com base no estado da terra
        if (state === 'empty') plot.innerText = '🟫';
        else if (state === 'planted') plot.innerText = '🌱';
        else if (state === 'ready') plot.innerText = '🌽';

        plot.addEventListener('click', () => handlePlotClick(index));
        gridElement.appendChild(plot);
    });
}

// Altera a ferramenta selecionada pelos botões
function changeTool(tool) {
    currentTool = tool;
    msgElement.innerText = `Ferramenta selecionada: ${tool.toUpperCase()}`;
}

// Processa o clique em um canteiro da fazenda
function handlePlotClick(index) {
    if (currentTool === 'plant' && plots[index] === 'empty') {
        plots[index] = 'planted';
        msgElement.innerText = "Semente plantada! Ela precisa de cuidados para crescer.";
        
        // Simula o crescimento após 4 segundos
        setTimeout(() => {
            if (plots[index] === 'planted') {
                plots[index] = 'ready';
                createGrid();
            }
        }, 4000);

    } else if (currentTool === 'water' && plots[index] === 'planted') {
        if (money >= 10) {
            money -= 10;
            sustainability = Math.min(100, sustainability + 5);
            plots[index] = 'ready'; // Irrigação sustentável acelera o crescimento
            msgElement.innerText = "Irrigação gota-a-gota aplicada! +Sustentabilidade.";
        } else {
            msgElement.innerText = "Dinheiro insuficiente para irrigar!";
        }

    } else if (currentTool === 'fertilize' && plots[index] === 'planted') {
        if (money >= 5) {
            money -= 5;
            sustainability = Math.max(0, sustainability - 15); // Prejudica o solo
            plots[index] = 'ready'; // Cresce instantaneamente
            msgElement.innerText = "Adubo químico aplicado! Crescimento rápido, mas degrada o solo.";
        } else {
            msgElement.innerText = "Dinheiro insuficiente para adubar!";
        }

    } else if (currentTool === 'harvest' && plots[index] === 'ready') {
        plots[index] = 'empty';
        food += 10;
        money += 25; // Venda do alimento colhido
        msgElement.innerText = "Alimento colhido com sucesso! +$25 moedas.";
    }

    updateHUD();
    createGrid();
    checkGameOver();
}

// Atualiza os dados na interface
function updateHUD() {
    moneyElement.innerText = money;
    foodElement.innerText = food;
    sustElement.innerText = sustainability;
}

// Verifica se o jogador faliu ou destruiu o meio ambiente
function checkGameOver() {
    if (sustainability <= 0) {
        alert("Fim de Jogo! Sua fazenda faliu ecologicamente devido ao excesso de químicos.");
        resetGame();
    }
}

function resetGame() {
    money = 100;
    food = 0;
    sustainability = 100;
    plots.fill('empty');
    updateHUD();
    createGrid();
}

// Início do jogo
createGrid();
