// Importa os dados das categorias de filmes e séries
import { categories } from './data.js';
// Importa a função para criar carrosseis
import { createCarousel } from './components/Carousel.js';

// Espera a página carregar completamente antes de executar o código
document.addEventListener('DOMContentLoaded', () => {
    // Pega o nome e a imagem do perfil ativo salvos no navegador
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se o perfil foi salvo, atualiza o nome e a imagem na tela
    if (nomePerfil && imagemPerfil) {
        const kidsLink = document.querySelector('.kids-link'); // Link para o perfil kids
        const profileIcon = document.querySelector('.profile-icon'); // Ícone do perfil
        
        if (kidsLink) kidsLink.textContent = nomePerfil; // Troca o texto do link
        if (profileIcon) profileIcon.src = imagemPerfil; // Troca a imagem do ícone
    }

    // Pega o container principal onde os carrosseis serão colocados
    const container = document.getElementById('main-content');
    
    // Se o container existe, cria um carrossel para cada categoria
    if (container) {
        categories.forEach(category => { // Para cada categoria na lista
            const carousel = createCarousel(category); // Cria o carrossel
            container.appendChild(carousel); // Adiciona o carrossel na página
        });
    }
});
