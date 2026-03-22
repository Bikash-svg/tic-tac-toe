import { state } from "../state.js";


export function checkDraw(){

    const resetBtnPlr1 = document.querySelector('.resetBtnPlr1')
    const resetBtnPlr2 = document.querySelector('.resetBtnPlr2')

    const plr1 = document.querySelector('.plr1')
    const plr2 = document.querySelector('.plr2')

    const plrTurn1 = document.querySelector('.plrTurn1')
    const plrTurn2 = document.querySelector('.plrTurn2')


    const isDraw = state.board.every( cell => cell !== null)

    if(isDraw && !state.isGameOver){
        state.isGameOver = true
        console.log('draw')

        state.currentPlayer = state.currentPlayer === 'x' ? 'o' : 'x'

        resetBtnPlr1.style.display = 'flex'
        resetBtnPlr2.style.display = 'flex'

        plr1.style.display = 'none'
        plr2.style.display = 'none'

        plrTurn1.style.display = 'none'
        plrTurn2.style.display = 'none'

        return true
    }
    
    return false
    
}