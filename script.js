// Seleciona elementos do menu de idiomas
const languageSwitcher = document.querySelector('.language-switcher');
const languageMenu = document.querySelector('.language-menu');
const langButtons = languageMenu.querySelectorAll('button');

// Alterna a visibilidade do menu ao clicar no .zip
languageSwitcher.addEventListener('click', (e) => {
  e.stopPropagation(); // evita fechar imediatamente
  languageMenu.classList.toggle('show');
});

// Fecha o menu ao clicar fora
document.addEventListener('click', () => {
  languageMenu.classList.remove('show');
});

// Altera todos os textos da página ao clicar em um idioma
langButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selectedLang = button.dataset.lang; // "pt", "en", "es"
    
    // Cria a chave correta para dataset (data-lang-pt -> langPt)
    const propName = `lang${selectedLang.charAt(0).toUpperCase()}${selectedLang.slice(1)}`;

    // Atualiza todos os elementos que têm data-lang-pt (ou qualquer data-lang-*)
    document.querySelectorAll('[data-lang-pt]').forEach(el => {
      if (el.dataset[propName]) {
        el.innerHTML = el.dataset[propName];
      }
    });

    // Fecha o menu após a escolha
    languageMenu.classList.remove('show');
  });
});