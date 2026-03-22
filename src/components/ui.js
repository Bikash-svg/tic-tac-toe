// ui.js
import { checkWin } from "../game/win.js"
import { state } from "../state.js"
import { switchTimeBar } from "./currentPlrTimer.js"


export function whenClick(index){
    
    console.log(state.currentPlayer)

    if(state.board[index] !== null) return

    if(state.isGameOver) return

    
    state.board[index] = state.currentPlayer
    
    // state.isClicked = true
    
    const cell = document.querySelectorAll('.block')
    
    // cell[index].classList.add(state.blockFill)
    const MainBoard = document.querySelector('.gameBoard')
    
    if(state.currentPlayer === 'x'){
        cell[index].innerHTML = `<img src="./src/assets/x-mark.svg">`
        // MainBoard.classList.add('main-gameBoard-border-x')
    }else{
        cell[index].innerHTML = `<img src="./src/assets/o-mark.svg">`
        // MainBoard.classList.add('main-gameBoard-border-o')
    }
    
    if(checkWin()) return

    // console.log(state.currentPlayer)
    
    switchTimeBar()
    
    state.currentPlayer = state.currentPlayer === 'x' ? 'o' : 'x'
    
    
}


