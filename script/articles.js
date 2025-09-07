// VARIABILI
let article = document.querySelectorAll("article")
let newArticle = document.querySelector(".last button")
let countNewArticle = 0
let countLetterP 
let valorChapterh1
let valorChapterh2

// CONTEGGIO CARATTERI

let countCharacter = document.querySelector("#count-charact button")

let result1 = document.querySelector("#count-charact .result")

countCharacter.addEventListener("click", function(){    
    let chapterh1 = document.querySelectorAll(".visibile h1")
    let chapterh2 = document.querySelectorAll(".visibile h2")
    let paragraph = document.querySelectorAll(".visibile p")

    let array = []
    array.push(paragraph)
    array.push(chapterh1)
    array.push(chapterh2)

    let sumCharacter = 0
    let sumSpace = 0

    for(let j = 0; j < array.length; j++){
        for(let i = 0; i < array[j].length; i++){
            countLetterP = array[j][i].textContent.split("")
            sumCharacter = sumCharacter + countLetterP.length
            
            for(let k = 0; k < countLetterP.length; k ++){
                if(countLetterP[k] == " "){
                    sumSpace++
                }
            }
        }       
    }   
    result1.innerHTML = sumCharacter - sumSpace
})

//CONTEGGIO DELLE PAROLE

let countWord = document.querySelector("#count-word button")
let result2 = document.querySelector("#count-word .result")

countWord.addEventListener("click", function(){
    let chapterh1 = document.querySelectorAll(".visibile h1")
    let chapterh2 = document.querySelectorAll(".visibile h2")
    let paragraph = document.querySelectorAll(".visibile p")
    let valorWord
    let sum = 0 

    let array = []
    array.push(paragraph)
    array.push(chapterh1)
    array.push(chapterh2)

    for(let j = 0; j < array.length; j++){
        for(let i = 0; i < array[j].length; i++){
            valorWord = array[j][i].textContent.split(" ")
            sum = sum + valorWord.length    
        }
    }
    result2.innerHTML = sum 
})

// CONTEGGIO TITOLI E PARAGRAFI


let countChapter = document.querySelector("#count-chapter button")
let result3 = document.querySelector("#count-chapter .result")

countChapter.addEventListener("click", function(){
    let chapterh1 = document.querySelectorAll(".visibile h1")
    let chapterh2 = document.querySelectorAll(".visibile h2")
    let paragraph = document.querySelectorAll(".visibile p")

    result3.innerHTML = "Titoli " + (chapterh1.length + chapterh2.length) + " Paragrafi " + paragraph.length
})

//CONTEGGIO DELLE VOCALI

let count = document.querySelector("#vowels .result");
let countVowels = document.querySelector("#vowels button");
let options = document.querySelectorAll("#vowels option");

countVowels.addEventListener("click", function() {
    let chapterh1 = document.querySelectorAll(".visibile h1")
    let chapterh2 = document.querySelectorAll(".visibile h2")
    let paragraph = document.querySelectorAll(".visibile p")

    let array = []
    array.push(paragraph)
    array.push(chapterh1)
    array.push(chapterh2)

    let sumVowels = 0;
    let selectedOption = document.querySelector("#vowels select").value; 
    const allVowels = ['a', 'e', 'i', 'o', 'u']

    for(let j = 0; j < array.length; j++){
        for (let i = 0; i < array[j].length; i++) {
            let valor = array[j][i].textContent.split("");
            
            if(selectedOption == "a" || selectedOption == "e" || selectedOption == "i" || selectedOption == "o" || selectedOption == "u"){
                for (let k = 0; k < valor.length; k++) {
                    if (valor[k].toLowerCase() === selectedOption) { 
                        sumVowels++;
                    }
                }
            }
            else {
                for (let k = 0; k < valor.length; k++) {
                    if(allVowels.includes(valor[k].toLowerCase())){
                        sumVowels++
                    }
                }
           
            } 
        }
    }
    count.innerHTML = sumVowels;
});


// CAMBIO ARTICOLO
newArticle.addEventListener("click", function(){
    countNewArticle++
    switch(countNewArticle){
        case 0: article[2].classList.remove("visibile");
                article[0].classList.add("visibile");
                result1.innerHTML = 0
                result2.innerHTML = 0
                result3.innerHTML = 0
                count.innerHTML = 0
                break;
        case 1: article[0].classList.remove("visibile");
                article[1].classList.add("visibile");
                result1.innerHTML = 0
                result2.innerHTML = 0
                result3.innerHTML = 0
                count.innerHTML = 0
                break;
        case 2: article[1].classList.remove("visibile");
                article[2].classList.add("visibile");
                result1.innerHTML = 0
                result2.innerHTML = 0
                result3.innerHTML = 0
                count.innerHTML = 0
                countNewArticle = -1
                break;
    }
})
