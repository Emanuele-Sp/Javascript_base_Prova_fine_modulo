let puzzleBoard = document.querySelector("#puzzle-board")
let tilesBox = document.querySelector("#tiles-box")
let reset = document.getElementById('reset')
let message = document.getElementById('message')
let arrPuzzle = ['immagini/puzzle/1.jpg', 'immagini/puzzle/2.jpg', 'immagini/puzzle/3.jpg', 'immagini/puzzle/4.jpg', 'immagini/puzzle/5.jpg', 'immagini/puzzle/6.jpg', 'immagini/puzzle/7.jpg', 'immagini/puzzle/8.jpg', 'immagini/puzzle/9.jpg', 'immagini/puzzle/10.jpg', 'immagini/puzzle/11.jpg', 'immagini/puzzle/12.jpg', 'immagini/puzzle/13.jpg', 'immagini/puzzle/14.jpg', 'immagini/puzzle/15.jpg', 'immagini/puzzle/16.jpg']

// Copio l'array di partenza
let arrPuzzleCombined = arrPuzzle.slice()

playAgain()

// Inserisco il codice in una funzione per poterla richiamare al reset
function playAgain(){

    arrPuzzleCombined.sort(() => Math.random() - 0.5)
    let casella
    let image
    let arrayCompleto = []
    let counter = 0
    
    // Creo gli elementi del DOM con le parti dell'immagine 
    for(let i = 0; i < 16; i++){
        let divTilesBox = document.createElement("div")
        divTilesBox.classList.add('tiles')
        let img = document.createElement('img')
        img.setAttribute("src", `${arrPuzzleCombined[i]}`); 
        divTilesBox.append(img)
        tilesBox.append(divTilesBox)
        arrayCompleto.push('')
        
        singleClick()

        // Evento click per copiare l'immagine
        function singleClick(){
        divTilesBox.addEventListener('click', () => {
            casella = `${arrPuzzleCombined[i]}`
            image = img
            singleClick()
        }, {once: true})
    }
    }
 
    // Creo gli elementi del DOM senza immagine
    for(let i = 0; i < arrPuzzleCombined.length; i++){
        let divPuzzleBoard = document.createElement("div")
        divPuzzleBoard.classList.add('tiles-drag')
        let imgBoard = document.createElement('img')
        imgBoard.setAttribute('src', '');
        divPuzzleBoard.append(imgBoard)
        puzzleBoard.append(divPuzzleBoard) 

        // Evento doppio clicco per trasferire l'immagine
        divPuzzleBoard.addEventListener('dblclick', () => {

            dobbleClcik()   
            
            // Creo una fuzione da richiamare esternamente e anche internamente alla funzione stessa per ovviare all'eliminazione del click se si clicca per errore due casella per inserire la stessa immagine
            function dobbleClcik(){  
                if(image.getAttribute("src") !== '') {
                    imgBoard.setAttribute('src', casella)
                    image.setAttribute("src", '');   
                    arrayCompleto[i] = casella
                    counter++
                    correct = true
        
                    if(counter == 16){
                        for (let i = 0; i < arrPuzzle.length; i++){
        
                            if((arrPuzzle[i] !== arrayCompleto[i]) && (counter <= 16)){
                                                                  
                                message.innerHTML = `Game over! Le tessere non sono nell'ordine corretto`
                                message.style.display = 'block'
                                correct = false
                                break;                            
                            }
                            else{
                                message.innerHTML = 'Congratulazioni hai vinto'
                                message.style.display = 'block'
                            }
                        }
                    }
                }
                else{
                    message.style.display = 'block'
                    message.innerHTML = `Scegli un altra casella`
                    setTimeout(() => {
                        message.style.display = 'none'
                    }, 2000)
                    divPuzzleBoard.addEventListener('dblclick', () => {
                        dobbleClcik()
                    })
        
                }          
            }
        }, {once: true})
    } 
}

// Bottone per il reset
reset.addEventListener('click', () => {
    puzzleBoard.innerHTML = ''
    tilesBox.innerHTML = ''
    arrayCompleto = []
    counter = 0
    message.style.display = 'none'
    playAgain()
})