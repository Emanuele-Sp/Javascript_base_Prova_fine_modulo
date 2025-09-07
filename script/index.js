// Creazione di un elemento immagine e aggiunta al DOM con movimento da sinistra a destra
const createSlidingImage = () => {
    const img = document.createElement('img');
    img.src = 'immagini/mouse.webp'; // Assicurati che il file mouse.webp sia nella directory corretta
    img.alt = 'Mouse';
    img.style.position = 'fixed';
    img.style.transform = 'rotate(270deg)'; // Ruota l'immagine di 180 gradi
    img.style.bottom = '20px';
    img.style.left = '-100px'; // Partenza fuori dallo schermo a sinistra
    img.style.width = '100px'; // Puoi regolare la dimensione
    img.style.height = '100px';
    img.style.transition = 'left 7s ease-in-out'; // Transizione fluida
    document.body.appendChild(img);

    // Effetto di movimento da sinistra a destra
    setTimeout(() => {
        img.style.left = 'calc(200%)'; // Sposta l'immagine verso destra
    }, 700);

    // Rimuovi l'immagine dopo 4 secondi
    setTimeout(() => {
        img.remove();
    }, 7000);
};

// Esegui la funzione ogni 4 secondi
setInterval(createSlidingImage, 7000);
const img = document.createElement('img');
    img.src = 'immagini/spider.png'; // Assicurati che il file spider.png sia nella directory corretta
    img.alt = 'Spider';
    img.style.position = 'fixed';
    img.style.top = '-350px'; // Partenza dall'alto
    img.style.left = '0px'; // Partenza da sinistra
    img.style.width = '220px'; // Dimensione dell'immagine
    img.style.height = '350px';
    img.style.opacity = '1'; // L'immagine è visibile
    img.style.transition = 'transform 3s ease-in-out'; // Transizione per il movimento
    document.body.appendChild(img);
const createBouncingSpiderImage = () => {
    

    // Effetto di discesa
    setTimeout(() => {
        img.style.transform = 'translate(0px, 350px)'; // Sposta l'immagine verso il basso
    }, 1000);

    // Effetto di risalita
    setTimeout(() => {
        img.style.transform = 'translate(0px, 0px)'; // Riporta l'immagine verso l'alto
    }, 4100);


};

// Esegui la funzione ogni 5 secondi
setInterval(createBouncingSpiderImage, 7000);


const addClickEventToImages = () => {
    const images = document.querySelectorAll('img'); // Seleziona tutte le immagini nella pagina
    for (let i = 0; i < images.length; i++) {
        images[i].addEventListener('click', (e) => {

            if(e.target.getAttribute('src').includes('1')){
                location.href = 'articles.html'
            }else if(e.target.getAttribute('src').includes('2')){
                location.href = 'hangman.html'
            }else{
                location.href = 'puzzle.html'
            }
            
        });
    }
};

addClickEventToImages(); // Aggiungi l'evento click a tutte le immagini
