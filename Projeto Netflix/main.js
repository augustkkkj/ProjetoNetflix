/**
 * Sistema de Tema Dark/Light Mode
 * Gerencia a alternância entre temas e persiste no localStorage
 */

(function() {
    // Configurações
    const STORAGE_KEY = 'netflix-theme';
    const LIGHT_MODE_CLASS = 'light-mode';
    const DARK_MODE_CLASS = 'dark-mode';

    /**
     * Inicializa o sistema de temas
     */
    function init() {
        // Verificar tema salvo no localStorage
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        // Se não houver tema salvo, usar preferência do sistema
        if (!savedTheme) {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            const theme = prefersDark ? 'dark' : 'light';
            setTheme(theme);
        } else {
            setTheme(savedTheme);
        }

        // Configurar evento do botão
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', toggleTheme);
        }

        // Detectar mudanças de preferência do sistema
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
            if (!localStorage.getItem(STORAGE_KEY)) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        });
    }

    /**
     * Define o tema
     * @param {string} theme - 'dark' ou 'light'
     */
    function setTheme(theme) {
        const html = document.documentElement;
        const body = document.body;

        if (theme === 'light') {
            body.classList.add(LIGHT_MODE_CLASS);
            body.classList.remove(DARK_MODE_CLASS);
            html.style.colorScheme = 'light';
        } else {
            body.classList.remove(LIGHT_MODE_CLASS);
            body.classList.add(DARK_MODE_CLASS);
            html.style.colorScheme = 'dark';
        }

        // Salvar preferência
        localStorage.setItem(STORAGE_KEY, theme);

        // Atualizar atributo data para possíveis seletores CSS
        html.setAttribute('data-theme', theme);
    }

    /**
     * Alterna entre os temas
     */
    function toggleTheme() {
        const currentTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);

        // Adicionar animação ao botão
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.style.transform = 'scale(1.2)';
            setTimeout(() => {
                themeToggle.style.transform = '';
            }, 300);
        }
    }

    /**
     * Obtém o tema atual
     * @returns {string} Tema atual ('dark' ou 'light')
     */
    function getCurrentTheme() {
        return localStorage.getItem(STORAGE_KEY) || 'dark';
    }

    /**
     * Expõe funções públicas
     */
    window.themeManager = {
        toggle: toggleTheme,
        set: setTheme,
        get: getCurrentTheme
    };

    // Inicializar quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


// Seleciona todos os elementos HTML com a classe 'imagem-perfil' (as imagens dos perfis)
let perfis = document.querySelectorAll('.imagem-perfil');

// Itera sobre cada elemento de perfil encontrado
perfis.forEach(function(perfil){

    // Adiciona um ouvinte de evento para quando o mouse entra no elemento (mouseenter)
    perfil.addEventListener("mouseenter", function(){

        // Obtém o valor do atributo 'data-animado', que contém a URL da imagem animada
        let animado = perfil.getAttribute("data-animado")
        // Define a propriedade 'src' da imagem para a URL da versão animada, fazendo a troca visual
        perfil.src = animado

    })

    // Adiciona um ouvinte de evento para quando o mouse sai do elemento (mouseleave)
    perfil.addEventListener("mouseleave", function(){

        // Obtém o valor do atributo 'data-parado', que contém a URL da imagem parada (estática)
        let parado = perfil.getAttribute("data-parado")
        // Define a propriedade 'src' da imagem para a URL da versão parada, revertendo a troca visual
        perfil.src = parado

    })

})