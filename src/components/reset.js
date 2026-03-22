import { state } from "../state.js"
import { clearBoard } from "./board.js"
import { currentPlrTimer } from "./currentPlrTimer.js"


export function reset(){

    const MainBoard = document.querySelector('.gameBoard')
    
    const resetBtnPlr1 = document.querySelector('.resetBtnPlr1')
    const resetBtnPlr2 = document.querySelector('.resetBtnPlr2')
    
    const plr1 = document.querySelector('.plr1')
    const plr2 = document.querySelector('.plr2')

    const plrTurn1 = document.querySelector('.plrTurn1')
    const plrTurn2 = document.querySelector('.plrTurn2')
    // const restartBtn = document.querySelector('.restartBtn')


    function resetFunction(){
        if(state.isGameOver){
            
            
            clearBoard()
            
            state.currentPlayer = state.currentPlayer === 'x' ? 'o' : 'x'

            state.isGameOver = false

            MainBoard.classList.remove('main-gameBoard-border-win')

            resetBtnPlr1.style.display = 'none'
            resetBtnPlr2.style.display = 'none'
            plr1.style.display = 'none'
            plr2.style.display = 'none'

            plrTurn1.style.display = 'flex'
            plrTurn2.style.display = 'flex'
            
            
            console.log('board cleared')

            currentPlrTimer()


        }
    }

    resetBtnPlr1.addEventListener('click', () => {
        resetFunction()
    })
    resetBtnPlr2.addEventListener('click', () => {
        resetFunction()
    })
    
}