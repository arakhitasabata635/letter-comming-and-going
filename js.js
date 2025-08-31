const movingSpan1= document.querySelector('.span1')
const movingSpan2= document.querySelector('.span2')
let wordsArray1= ['Developer', 'Teacher', 'Dancer']
let wordsArray2= ['Student', 'Teacher', 'Dancer', 'Desiginer']



function autoType(wordsArray,movingElement){
let wordIndex=0
let cherectorIndex=0
let reverse=false
let skipUpdate=0
setInterval(()=>{
    if(skipUpdate){
        skipUpdate--
        return
    }
    if(!reverse){
        skipUpdate=2
        movingElement.innerText= movingElement.innerText + wordsArray[wordIndex][cherectorIndex]
        cherectorIndex++
    }else{
        movingElement.innerText=movingElement.innerText.slice(0,movingElement.innerText.length-1)
        cherectorIndex--
    }
    if(cherectorIndex===wordsArray[wordIndex].length){
        skipUpdate = 7
        reverse=true
    }
    if(movingElement.innerText.length===0 && reverse){
        wordIndex++
        cherectorIndex=0
        reverse=false
    }
    if(wordIndex===wordsArray.length){
        wordIndex=0
    }
},100)
}
autoType(wordsArray1,movingSpan1)
autoType(wordsArray2,movingSpan2)