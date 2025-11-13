// Classe para gerenciar o consumo da API
class ApiConsumer {
    constructor() {
        this.apiUrl = 'https://jsonplaceholder.typicode.com/users';
        this.initializeElements();
        this.bindEvents();
    }

    // Inicializar elementos do DOM
    initializeElements() {
        this.buscarBtn = document.getElementById('buscar-btn');
        this.loadingElement = document.getElementById('loading');
        this.errorMessage = document.getElementById('error-message');
        this.resultsContainer = document.getElementById('results-container');
    }

    // Vincular eventos
    bindEvents() {
        this.buscarBtn.addEventListener('click', () => this.buscarUsuarios());
    }

    // Método principal para buscar usuários
    async buscarUsuarios() {
        try {
            this.showLoading();
            this.clearPreviousResults();
            
            const usuarios = await this.fetchUsuarios();
            this.exibirUsuarios(usuarios);
            
        } catch (error) {
            this.showError(error.message);
        } finally {
            this.hideLoading();
        }
    }

    // Realizar requisição HTTP usando fetch()
    async fetchUsuarios() {
        try {
            const response = await fetch(this.apiUrl);
            
            // Verificar se a resposta foi bem-sucedida
            if (!response.ok) {
                throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
            }

            // Converter resposta para JSON
            const data = await response.json();
            
            // Validar se os dados são um array
            if (!Array.isArray(data)) {
                throw new Error('Formato de dados inválido recebido da API');
            }

            return data;

        } catch (error) {
            // Tratamento específico de diferentes tipos de erro
            if (error instanceof TypeError) {
                throw new Error('Erro de conexão: Verifique sua conexão com a internet');
            } else if (error.name === 'AbortError') {
                throw new Error('Requisição cancelada: Tempo limite excedido');
            } else {
                throw new Error(`Erro ao buscar dados: ${error.message}`);
            }
        }
    }

    // Exibir usuários na tela criando elementos dinamicamente
    exibirUsuarios(usuarios) {
        if (!usuarios || usuarios.length === 0) {
            this.showError('Nenhum usuário encontrado');
            return;
        }

        // Criar um fragmento de documento para melhor performance
        const fragment = document.createDocumentFragment();

        usuarios.forEach((usuario, index) => {
            const userCard = this.createUserCard(usuario, index);
            fragment.appendChild(userCard);
        });

        // Adicionar todos os cards de uma vez
        this.resultsContainer.appendChild(fragment);
    }

    // Criar card de usuário usando createElement()
    createUserCard(usuario, index) {
        // Card principal
        const card = document.createElement('div');
        card.className = 'user-card';
        card.style.animationDelay = `${index * 0.1}s`;

        // Título com nome do usuário
        const title = document.createElement('h3');
        title.innerHTML = `
            <span class="user-icon"></span>
            ${this.sanitizeText(usuario.name)}
        `;

        // Container para informações
        const infoContainer = document.createElement('div');

        // Informações do usuário
        const userInfo = [
            { label: 'Username:', value: usuario.username, type: 'text' },
            { label: 'Email:', value: usuario.email, type: 'email' },
            { label: 'Telefone:', value: usuario.phone, type: 'text' },
            { label: 'Website:', value: usuario.website, type: 'website' },
            { label: 'Cidade:', value: usuario.address?.city || 'N/A', type: 'text' },
            { label: 'Empresa:', value: usuario.company?.name || 'N/A', type: 'text' }
        ];

        userInfo.forEach(info => {
            const infoDiv = this.createInfoElement(info.label, info.value, info.type);
            infoContainer.appendChild(infoDiv);
        });

        // Montar o card
        card.appendChild(title);
        card.appendChild(infoContainer);

        return card;
    }

    // Criar elemento de informação
    createInfoElement(label, value, type) {
        const div = document.createElement('div');
        div.className = 'user-info';

        const labelElement = document.createElement('strong');
        labelElement.textContent = label;

        const valueElement = document.createElement('span');
        
        // Tratar diferentes tipos de informação
        switch (type) {
            case 'email':
                const emailLink = document.createElement('a');
                emailLink.href = `mailto:${value}`;
                emailLink.className = 'user-email';
                emailLink.textContent = value;
                valueElement.appendChild(emailLink);
                break;
            
            case 'website':
                const websiteLink = document.createElement('a');
                websiteLink.href = `https://${value}`;
                websiteLink.target = '_blank';
                websiteLink.rel = 'noopener noreferrer';
                websiteLink.className = 'user-website';
                websiteLink.textContent = value;
                valueElement.appendChild(websiteLink);
                break;
            
            default:
                valueElement.textContent = this.sanitizeText(value);
        }

        div.appendChild(labelElement);
        div.appendChild(valueElement);

        return div;
    }

    // Sanitizar texto para prevenir XSS
    sanitizeText(text) {
        if (typeof text !== 'string') return 'N/A';
        return text.replace(/[<>]/g, '');
    }

    // Mostrar indicador de carregamento
    showLoading() {
        this.buscarBtn.disabled = true;
        this.buscarBtn.textContent = 'Buscando...';
        this.loadingElement.classList.remove('hidden');
    }

    // Ocultar indicador de carregamento
    hideLoading() {
        this.buscarBtn.disabled = false;
        this.buscarBtn.textContent = 'Buscar Usuários';
        this.loadingElement.classList.add('hidden');
    }

    // Mostrar mensagem de erro
    showError(message) {
        this.errorMessage.textContent = message;
        this.errorMessage.classList.remove('hidden');
        
        // Auto-ocultar após 5 segundos
        setTimeout(() => {
            this.errorMessage.classList.add('hidden');
        }, 5000);
    }

    // Limpar resultados anteriores
    clearPreviousResults() {
        this.resultsContainer.innerHTML = '';
        this.errorMessage.classList.add('hidden');
    }
}

// Utilitários adicionais
class Utils {
    // Debounce para evitar múltiplas requisições simultâneas
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Verificar se há conexão com a internet
    static isOnline() {
        return navigator.onLine;
    }

    // Mostrar notificação de status da conexão
    static monitorConnection() {
        window.addEventListener('online', () => {
            console.log('Conexão restaurada');
        });

        window.addEventListener('offline', () => {
            console.log('Conexão perdida');
        });
    }
}

// Inicializar aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Verificar suporte a fetch
        if (!window.fetch) {
            throw new Error('Seu navegador não suporta a API fetch. Por favor, atualize seu navegador.');
        }

        // Inicializar consumidor de API
        new ApiConsumer();
        
        // Monitorar conexão
        Utils.monitorConnection();
        
        console.log('Aplicação inicializada com sucesso!');
        
    } catch (error) {
        console.error('Erro ao inicializar aplicação:', error);
        
        // Mostrar erro na página se não conseguir inicializar
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = `Erro de inicialização: ${error.message}`;
        document.body.insertBefore(errorDiv, document.body.firstChild);
    }
});

// Exportar para uso em testes (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ApiConsumer, Utils };
}