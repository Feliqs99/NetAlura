// Importa a função para criar cartões de filme
import { createCard } from './Card.js';

// Função para criar um carrossel de filmes para uma categoria
export function createCarousel(category) {
    // Cria o elemento da seção do slider
    const section = document.createElement('div');
    section.className = 'slider-section';

    // Cabeçalho com título e indicadores
    const header = document.createElement('div');
    header.className = 'slider-header';

    // Título da categoria
    const title = document.createElement('h2');
    title.className = 'slider-title';
    title.innerText = category.title; // Define o texto do título

    // Indicadores de navegação
    const indicators = document.createElement('div');
    indicators.className = 'slider-indicators';

    // Adiciona título e indicadores ao cabeçalho
    header.appendChild(title);
    header.appendChild(indicators);
    section.appendChild(header);

    // Linha de filmes
    const row = document.createElement('div');
    row.className = 'movie-row';

    // Para cada item na categoria, cria um cartão
    category.items.forEach(item => {
        const card = createCard(item); // Cria o cartão
        row.appendChild(card); // Adiciona à linha
    });

    // Adiciona a linha à seção
    section.appendChild(row);
    return section; // Retorna a seção completa
}
