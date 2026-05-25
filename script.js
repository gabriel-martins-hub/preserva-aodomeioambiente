// Script responsavel pela interatividade: contador simbolico e feedbacks

// Inicializa o contador com base no localStorage ou valor padrao
let savedTrees = localStorage.getItem('greenFutureTrees');
let treeCount = (savedTrees !== null) ? parseInt(savedTrees, 10) : 12450;

// Referencias DOM
const treeSpan = document.getElementById('treeCounter');
const addBtn = document.getElementById('addTreesBtn');
const removeBtn = document.getElementById('removeTreesBtn');
const resetBtn = document.getElementById('resetTreesBtn');
const actionButton = document.getElementById('actionButton');

// Funcao para atualizar display e salvar
function updateCounterDisplay() {
    if(treeSpan) {
        treeSpan.innerText = treeCount.toLocaleString('pt-BR');
    }
    localStorage.setItem('greenFutureTrees', treeCount);
}

// Funcao para adicionar arvores
function addTrees(amount = 10) {
    treeCount += amount;
    updateCounterDisplay();
    showFloatingMessage(`✓ Adicionadas ${amount} arvores plantadas! Total preservado: ${treeCount.toLocaleString('pt-BR')} unidades.`, '#4caf50');
}

// Funcao para remover arvores
function removeTrees(amount = 5) {
    let newVal = treeCount - amount;
    if(newVal < 0) {
        showFloatingMessage(`⚠ Aviso: O contador nao pode ficar negativo. Preserve mais florestas e evite o desmatamento.`, '#ff9800');
        return;
    }
    treeCount = newVal;
    updateCounterDisplay();
    showFloatingMessage(`⚠ Remocao de ${amount} arvores registrada. O desmatamento e uma das principais causas das mudancas climaticas.`, '#ff9800');
}

// Reset para valor padrao
function resetTrees() {
    treeCount = 15000;
    updateCounterDisplay();
    showFloatingMessage(`↺ Contador reiniciado para 15.000 arvores. Esta e uma meta simbolica de preservacao florestal.`, '#9e9e9e');
}

// Exibir mensagem flutuante
function showFloatingMessage(msg, bgColor) {
    const toast = document.createElement('div');
    toast.innerText = msg;
    toast.style.position = 'fixed';
    toast.style.bottom = '30px';
    toast.style.left = '50%';
    toast.style.transform = 'translateX(-50%)';
    toast.style.backgroundColor = bgColor || '#2e7d64';
    toast.style.color = '#ffffff';
    toast.style.fontFamily = "'Times New Roman', Times, serif";
    toast.style.fontWeight = 'bold';
    toast.style.padding = '14px 26px';
    toast.style.borderRadius = '60px';
    toast.style.boxShadow = '0 8px 25px rgba(0,0,0,0.25)';
    toast.style.zIndex = '9999';
    toast.style.fontSize = '0.95rem';
    toast.style.backdropFilter = 'blur(5px)';
    toast.style.border = '2px solid rgba(255,255,255,0.3)';
    toast.style.maxWidth = '90%';
    toast.style.textAlign = 'center';
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s';
        setTimeout(() => {
            if(toast.parentNode) toast.remove();
        }, 400);
    }, 3500);
}

// Configurar botoes "Informacoes Detalhadas"
function setupSaibaMaisButtons() {
    const botoesInfo = document.querySelectorAll('.btn-saiba');
    botoesInfo.forEach((btn) => {
        btn.addEventListener('click', (e) => {
            const card = btn.closest('.eco-card');
            let tituloCard = '';
            if(card) {
                const titleEl = card.querySelector('.card-title');
                if(titleEl) tituloCard = titleEl.innerText;
            }
            let mensagem = '';
            if(tituloCard.includes('Reflorestamento')) {
                mensagem = '📊 INFORMACOES TECNICAS: Estudos da Embrapa indicam que areas reflorestadas podem recuperar ate 80% da biodiversidade original em 20 anos. Programas de pagamento por servicos ambientais (PSA) incentivam proprietarios rurais a restaurar areas degradadas. Cada hectare reflorestado pode armazenar ate 200 toneladas de carbono. O reflorestamento com especies nativas e fundamental para recuperar a fauna local e os servicos ecossistemicos.';
            } else if(tituloCard.includes('Energias Renovaveis')) {
                mensagem = '📊 INFORMACOES TECNICAS: A Agencia Internacional de Energia (IEA) projeta que as energias renovaveis serao responsaveis por 90% da nova capacidade eletrica instalada ate 2030. O custo da energia solar caiu 85% na ultima decada. O setor solar empregou mais de 4 milhoes de pessoas globalmente. A energia eolica offshore tem potencial para suprir toda a demanda eletrica mundial varias vezes.';
            } else if(tituloCard.includes('Reciclagem')) {
                mensagem = '📊 INFORMACOES TECNICAS: A Politica Nacional de Residuos Solidos (PNRS) estabelece metas para a eliminacao dos lixoes. A taxa de reciclagem de aluminio no Brasil atinge 97%. A economia circular pode gerar 4,5 trilhoes de dolares em beneficios economicos ate 2030, segundo a Fundacao Ellen MacArthur. A coleta seletiva eficiente pode desviar até 70% dos residuos dos aterros sanitarios.';
            } else {
                mensagem = '📊 Preservacao ambiental envolve acoes individuais e coletivas. Pequenas mudancas geram grande impacto. Cobre politicas publicas ambientais e participe de movimentos locais.';
            }
            showFloatingMessage(mensagem, '#2e7d64');
        });
    });
}

// Configurar botao de acao do CTA
function setupActionButton() {
    if(actionButton) {
        actionButton.addEventListener('click', () => {
            showFloatingMessage(`✨ Obrigado pelo seu interesse! Comece hoje mesmo: reduza o consumo, recicle, plante uma arvore e compartilhe conhecimento! Pequenas acoes diarias geram grandes transformacoes.`, '#f9a825');
        });
    }
}

// Configurar eventos dos botoes do contador
function setupCounterEvents() {
    if(addBtn) addBtn.addEventListener('click', () => addTrees(10));
    if(removeBtn) removeBtn.addEventListener('click', () => removeTrees(5));
    if(resetBtn) resetBtn.addEventListener('click', resetTrees);
}

// Inicializacao
document.addEventListener('DOMContentLoaded', () => {
    if(treeSpan) updateCounterDisplay();
    setupCounterEvents();
    setupSaibaMaisButtons();
    setupActionButton();
    
    setTimeout(() => {
        showFloatingMessage(`🌿 Bem-vindo ao portal GreenFuture! Explore informacoes cientificas sobre reflorestamento com mudas de arvores e reciclagem com coleta seletiva.`, '#0f4c3a');
    }, 800);
});