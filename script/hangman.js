let alphabet = document.querySelector("#alphabet-container")
let guessedLetters = document.querySelector("#guessed-letters")
let insertWord = document.querySelector(".hide")
let resetGame = document.querySelector("button")
let hangman = document.querySelector("#hangman img")

let word = ["amico", "sole", "luna", "vento", "mare", "cielo", "fiume", "foresta", "montagna", "campo",
    "fiore", "albero", "cuore", "sogno", "sorriso", "amore", "luce", "ombra", "tempesta", "neve",
    "pioggia", "autunno", "primavera", "estate", "inverno", "città", "villaggio", "strada", "ponte", "casa",
    "porta", "finestra", "sedia", "tavolo", "libro", "penna", "foglio", "voce", "sguardo", "pelle",
    "vento", "profumo", "colore", "canto", "danza", "musica", "viaggio", "memoria", "gioia", "pace"];
let word2
let word3 = []
let divGuessLetter
let divTotal
let counter = 0

arrGuessedLetters = ["Lettere scelte:"]

let random = Math.floor(Math.random()*word.length)

word2 = word[random].split("")  
console.log(word2)      
                
    for(let i = 0; i < word2.length; i++ ){
        divGuessLetter = document.createElement("div")
        divGuessLetter.classList.add("toGuess")
        divGuessLetter.innerHTML = "#"
        word3.push(divGuessLetter.textContent)         
        insertWord.appendChild(divGuessLetter)           
    }
    
divTotal = document.querySelectorAll(".hide div")
                
for(let i = 65; i <= 90; i++){
    let div = document.createElement("div")
    div.classList.add("toGuessCover", "alphabet-letter")      
    div.innerHTML = String.fromCharCode(i)
    alphabet.appendChild(div)         

    div.addEventListener("click", ()=>{
        let letterFound = false
        arrGuessedLetters.push(div.textContent)          
        guessedLetters.innerHTML = arrGuessedLetters.join(" ")
        
        for (let i = 0; i < word2.length; i++){               
            if (div.textContent.toUpperCase() === word2[i].toUpperCase()){                             
                divTotal[i].innerHTML = word2[i].toUpperCase();
                word3[i] = word2[i].toLowerCase()
                letterFound = true

                if(word2.join(" ") == word3.join(" ") ){
                    endGame()
                    hangman.setAttribute("src", "immagini/hangman/victory.gif")
                }
            }
        }        
                        
        if(!letterFound){
            counter++
            if(counter <= 6)
            switch(counter){
                case 1: hangman.setAttribute("src", "immagini/hangman/hangman-1.svg")
                    break;
                case 2: hangman.setAttribute("src", "immagini/hangman/hangman-2.svg")
                    break;
                case 3: hangman.setAttribute("src", "immagini/hangman/hangman-3.svg")
                    break;
                case 4: hangman.setAttribute("src", "immagini/hangman/hangman-4.svg")
                    break;
                case 5: hangman.setAttribute("src", "immagini/hangman/hangman-5.svg")
                    break;
                case 6: hangman.setAttribute("src", "immagini/hangman/hangman-6.svg")
                    break;
            }

            else{
                endGame()
                hangman.setAttribute("src", "immagini/hangman/lost.gif")                  
            }
        }           
    }, { once: true })
}

resetGame.addEventListener("click", ()=>{
    location.reload()
})

function endGame(){
    let stopGame = document.getElementById("stop-game")
    stopGame.style.display = "block"
    resetGame.style.zIndex = 15
    resetGame.innerHTML = "Gioca di nuova"

}  
