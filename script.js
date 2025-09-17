document.addEventListener('DOMContentLoaded', () => {
    const resultInput = document.getElementById('result');
    let currentExpression = '';
    let isCalculated = false;

    // Função para atualizar o display da calculadora
    function updateDisplay(value) {
        if (isCalculated) {
            currentExpression = value;
            isCalculated = false;
        } else {
            currentExpression += value;
        }
        resultInput.value = currentExpression;
    }

    // Adiciona "ouvintes" de clique para os botões numéricos e de ponto decimal
    document.querySelectorAll('.number, .decimal').forEach(button => {
        button.addEventListener('click', (event) => {
            const value = event.target.textContent;
            updateDisplay(value);
        });
    });

    // Adiciona "ouvintes" de clique para os operadores
    document.querySelectorAll('.operator').forEach(button => {
        button.addEventListener('click', (event) => {
            const operator = event.target.textContent;
            // Impede que a expressão comece com um operador
            if (currentExpression !== '' || operator === '-') {
                updateDisplay(operator);
            }
        });
    });

    // "Ouvinte" para o botão de igual (=)
    document.querySelector('.equals').addEventListener('click', () => {
        try {
            // Usa a função `eval()` para calcular a expressão.
            // Atenção: `eval()` pode ser inseguro em aplicações que lidam com entradas de usuários não confiáveis.
            // Para uma calculadora simples, é aceitável, mas em projetos mais complexos, o ideal é usar um parser matemático.
            const result = eval(currentExpression);
            resultInput.value = result;
            currentExpression = String(result);
            isCalculated = true;
        } catch (error) {
            resultInput.value = 'Erro';
            currentExpression = '';
        }
    });

    // "Ouvinte" para o botão de limpar (C)
    document.querySelector('.clear').addEventListener('click', () => {
        currentExpression = '';
        resultInput.value = '';
        isCalculated = false;
    });
});