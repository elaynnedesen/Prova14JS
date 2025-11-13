# 🌐 Aplicação Web de Consumo de API

Uma aplicação web simples e moderna que consome dados da API pública **JSONPlaceholder** e exibe informações de usuários no navegador, implementando todas as boas práticas de desenvolvimento web.

## ✨ Funcionalidades Principais

- ✅ **Requisições HTTP**: Utiliza a API `fetch()` para realizar requisições GET
- ✅ **Manipulação JSON**: Converte respostas da API em formato JSON utilizável  
- ✅ **Tratamento de Erros**: Implementa `try...catch` com mensagens amigáveis
- ✅ **Exibição Dinâmica**: Cria elementos HTML dinamicamente com `createElement()`
- ✅ **Interface Responsiva**: Design moderno adaptável a todos os dispositivos
- ✅ **Feedback Visual**: Indicadores de carregamento e animações suaves

## 📁 Estrutura do Projeto

```
PROVA AULA14/
├── index.html        # Página principal da aplicação
├── styles.css        # Estilos CSS responsivos
├── script.js         # Lógica JavaScript e consumo da API
└── README.md         # Documentação do projeto
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da página
- **CSS3**: Estilização moderna com flexbox, grid e animações
- **JavaScript ES6+**: Funcionalidades modernas incluindo:
  - Classes ES6
  - Async/Await
  - Fetch API
  - Template literals
  - Destructuring

## 📊 API Utilizada

**JSONPlaceholder**: https://jsonplaceholder.typicode.com/users

Esta API fornece dados fictícios de usuários incluindo:
- Nome e username
- Email e telefone
- Website
- Endereço (cidade)
- Informações da empresa

## 🎯 Como Usar

### 1️⃣ **Executar a Aplicação**
- **Opção 1**: Clique duplo no arquivo `index.html`
- **Opção 2**: Arraste o `index.html` para o navegador
- **Opção 3**: No terminal: `start index.html`

### 2️⃣ **Buscar Usuários**
- Clique no botão **"Buscar Usuários"**
- Aguarde o carregamento (indicador visual aparecerá)
- Os dados serão exibidos em cards organizados

### 3️⃣ **Interagir com os Dados**
- 📧 **Emails**: Clique para abrir seu cliente de email
- 🌐 **Websites**: Clique para visitar (abre em nova aba)
- 📱 **Responsivo**: Teste redimensionando a janela

## ⚡ Recursos Implementados

### Requisições HTTP
```javascript
// Exemplo de uso da fetch API com tratamento de erros
async fetchUsuarios() {
    try {
        const response = await fetch(this.apiUrl);
        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        throw new Error(`Erro ao buscar dados: ${error.message}`);
    }
}
```

### Criação Dinâmica de Elementos
```javascript
// Criação de cards usando createElement()
createUserCard(usuario, index) {
    const card = document.createElement('div');
    card.className = 'user-card';
    // ... resto da implementação
    return card;
}
```

### Tratamento de Erros
- Erros de conexão
- Erros HTTP (404, 500, etc.)
- Timeout de requisições
- Dados inválidos da API
- Problemas de parsing JSON

## 🎨 Recursos Visuais

- **Design Moderno**: Interface limpa com gradientes e sombras
- **Animações CSS**: Efeitos de hover e animações de entrada
- **Responsividade**: Layout adaptável para desktop, tablet e mobile
- **Feedback Visual**: Indicadores de carregamento e mensagens de erro
- **Cards Interativos**: Hover effects e links funcionais

## 🔧 Boas Práticas Implementadas

1. **💻 Código Limpo**: Estrutura em classes ES6 com métodos bem definidos
2. **🛡️ Tratamento de Erros**: Múltiplas camadas de validação e `try...catch`
3. **⚡ Performance**: Uso de `DocumentFragment` para manipulação eficiente do DOM
4. **🔒 Segurança**: Sanitização de dados para prevenir ataques XSS
5. **♿ Acessibilidade**: Links seguros com `rel="noopener noreferrer"`
6. **🔧 Manutenibilidade**: Código modular, comentado e reutilizável

## 🚦 Formas de Executar

### 🖱️ **Método Mais Simples**
1. Navegue até a pasta do projeto no Windows Explorer
2. Dê duplo clique no arquivo `index.html`
3. A aplicação abrirá automaticamente no seu navegador padrão

### 💻 **Via Terminal/PowerShell**
```powershell
# Navegue até a pasta do projeto
cd "c:\Users\nayne\OneDrive\Desktop\PROVA AULA14"

# Execute a aplicação
start index.html
```

### 🎯 **Arrastar e Soltar**
- Arraste o arquivo `index.html` para qualquer navegador
- A aplicação será executada imediatamente

## 🧪 Testando a Aplicação

### ✅ **Testes Funcionais**
1. **Funcionamento Normal**: 
   - Clique em "Buscar Usuários"
   - Verifique se 10 cards de usuários aparecem
   
2. **Teste de Erro**:
   - Desconecte sua internet
   - Clique em "Buscar Usuários"
   - Deve aparecer mensagem de erro amigável

### 📱 **Testes de Interface**
3. **Responsividade**: 
   - Redimensione a janela do navegador
   - Verifique se o layout se adapta

4. **Interatividade**:
   - Clique nos emails (deve abrir cliente de email)
   - Clique nos websites (deve abrir em nova aba)

## � Possíveis Melhorias Futuras

- 💾 Cache local dos dados para melhor performance
- 📄 Paginação para grandes volumes de dados  
- 🔍 Filtros de busca por nome, cidade, empresa
- 🌙 Modo escuro/claro para melhor experiência
- 🧪 Testes automatizados para maior confiabilidade
- 📱 Service Worker para funcionamento offline

## � Solução de Problemas

| Problema | Solução |
|----------|---------|
| **Dados não carregam** | Verifique sua conexão com a internet |
| **Erro no navegador** | Use um navegador moderno (Chrome, Firefox, Edge) |
| **Layout quebrado** | Certifique-se que os arquivos CSS e JS estão na mesma pasta |
| **Botão não funciona** | Verifique o console do navegador (F12) para erros |

## � Requisitos Atendidos

✅ **Estrutura HTML Básica**: Botão "Buscar" + área de resultados  
✅ **Requisições HTTP**: Método `fetch()` com API JSONPlaceholder  
✅ **Manipulação JSON**: Conversão com `.json()` e processamento  
✅ **Tratamento de Erros**: `try...catch` com mensagens amigáveis  
✅ **Exibição Dinâmica**: `createElement()` para criar elementos  

## �📄 Licença

Este projeto foi desenvolvido para fins **educacionais e demonstrativos**.

---

### 🎓 **PROVA AULA14** - Consumo de APIs 
*Implementação completa de uma aplicação web que consome APIs públicas usando JavaScript vanilla com todas as boas práticas de desenvolvimento*

**Status**: ✅ **CONCLUÍDO** - Todos os requisitos implementados com sucesso!