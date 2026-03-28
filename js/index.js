// Função para alternar entre Dark e Light Mode
document.getElementById('theme-toggle').addEventListener('click', function() {
    document.body.classList.toggle('light-mode');
    const icon = this.textContent === '🌙' ? '☀️' : '🌙';
    this.textContent = icon;
});

// Função para selecionar perfil e armazenar no localStorage
function selectProfile(element) {
    const img = element.querySelector('img');
    const name = element.querySelector('figcaption').textContent;
    const profile = {
        name: name,
        image: img.getAttribute('src')
    };
    localStorage.setItem('activeProfile', JSON.stringify(profile));
}
