import { score } from "../components/scoreBoard.js"
import { state } from "../state.js"
import { checkDraw } from "./draw.js"
import { whoWin } from "./whoWin.js"


const winCombo = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // row combo
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // col combo
    [0, 4, 8], [2, 4, 6] // digonal combo
]


export function checkWin(){

    // if(draw) return
    
    const winner = winCombo.some(combo => 
        combo.every(index => 
            state.board[index] !== null &&
            state.board[index] === state.board[combo[0]]
        )
    )


    const MainBoard = document.querySelector('.gameBoard')
    const resetBtnPlr1 = document.querySelector('.resetBtnPlr1')
    const resetBtnPlr2 = document.querySelector('.resetBtnPlr2')

    const plr1 = document.querySelector('.plr1')
    const plr2 = document.querySelector('.plr2')

    const plrTurn1 = document.querySelector('.plrTurn1')
    const plrTurn2 = document.querySelector('.plrTurn2')

    
    if(winner){
        state.isGameOver = true
        state.winner = state.currentPlayer
        MainBoard.classList.add('main-gameBoard-border-win')

        plrTurn1.style.display = 'none'
        plrTurn2.style.display = 'none'
        
        
        whoWin()
        score()
        return true
    }else{
        checkDraw()
    }
    
    return false
    
    
}