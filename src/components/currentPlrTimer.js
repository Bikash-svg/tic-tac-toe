import { state } from "../state.js";


const bar1 = document.querySelector('.timerBar1')
const bar2 = document.querySelector('.timerBar2')

const yourTurn1 = document.querySelector('.yourTurn1')
const yourTurn2 = document.querySelector('.yourTurn2')

const timerBar1 = document.querySelector('.timerBar1')
const timerBar2 = document.querySelector('.timerBar2')

let animationID = null

state.bar = bar1

export function currentPlrTimer(){

    if(state.isGameOver) return

    timerBar1.style.display = 'flex'
    timerBar2.style.display = 'flex'

    if(state.bar === bar1){
        yourTurn1.style.display = 'flex'
        yourTurn2.style.display = 'none'

        timerBar1.style.display = 'flex'
        timerBar2.style.display = 'none'
        
    }else if(state.bar === bar2){
        yourTurn1.style.display = 'none'
        yourTurn2.style.display = 'flex'

        timerBar1.style.display = 'none'
        timerBar2.style.display = 'flex'
        
    }

    cancelAnimationFrame(animationID)

    state.currentPlrTime = 7
    const totalTime = state.currentPlrTime * 1000 // 10000
    const startTime = Date.now()

    // console.log('startTime '+ startTime)


    function update(){

        const elapsed = Date.now() - startTime
        const remainng = totalTime - elapsed
        const percent = ( remainng / totalTime) * 100
        
        // console.log('dateNow '+ Date.now() + '\nelapsed ' + elapsed + '\nremainng ' + remainng + '\npercent ' + percent)


        state.bar.style.width = percent + '%'

        // console.log(state.bar)
        
        // if(percent < 40){
        //     state.bar.style.background = 'red'
        // }
        
        if(remainng > 0 && !state.isGameOver){
            animationID = requestAnimationFrame(update)
        }else if(remainng <= 0){
            state.bar.style.width = '0%'
            switchTimeBar()
            
            state.currentPlayer = state.currentPlayer === 'x' ? 'o' : 'x'
            
            console.log(state.currentPlayer)
        }

        // console.log(state.bar)
    }
    
    animationID = requestAnimationFrame(update)
    // switchTimeBar()
    
}


export function switchTimeBar(){

    cancelAnimationFrame(animationID)

    state.bar.style.width = '0%'
    
    state.bar = state.bar === bar1 ? bar2 : bar1
    
    currentPlrTimer()
    console.log('switched')
    
}





// plrTimer = setInterval(() => {

//     state.currentPlrTime -= 1

//     const percent = ( state.currentPlrTime / 5 ) * 100

//     const bar = document.querySelector('.timerBar')
//     bar.style.width = percent + '%'
    
//     if(state.currentPlrTime < 8){
//         bar.classList.add('timeBarSt')
//     }
// }, 1000)