// Função para pegar o ID do vídeo do YouTube a partir de um link
export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8"; // Se não há link, retorna um ID padrão
    if (url.includes('v=')) { // Se o link tem 'v=', pega o ID depois dele
        return url.split('v=')[1].split('&')[0];
    }
    return url.split('/').pop(); // Senão, pega a última parte do link
}

// Função para gerar uma pontuação de compatibilidade aleatória (80-99%)
export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80); // Número aleatório entre 80 e 99
}

// Função para gerar uma duração aleatória (para séries ou filmes)
export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm'; // Se tem progresso, é série; senão, filme
}

// Função para gerar um selo de idade aleatório
export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' }; // 50% de chance para cada
}
