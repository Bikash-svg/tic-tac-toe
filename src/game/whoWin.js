import { state } from "../state.js";


export function whoWin(){

    const winnerBoard = document.querySelector('.winnerBoard')
    const player2 = document.querySelector('#player2')
    const player1 = document.querySelector('#player1')
    const winnerBoardYou = document.querySelector('.winnerBoardYou')
    const winnerBoardBinod = document.querySelector('.winnerBoardBinod')
    const winnerBoardNone = document.querySelector('.winnerBoardNone')
    
    const resetBtnPlr1 = document.querySelector('.resetBtnPlr1')
    const resetBtnPlr2 = document.querySelector('.resetBtnPlr2')

    const plr1 = document.querySelector('.plr1')
    const plr2 = document.querySelector('.plr2')


    resetBtnPlr1.style.display = 'none'
    resetBtnPlr2.style.display = 'none'
    plr1.style.display = 'flex'
    plr2.style.display = 'flex'

    
    
    if(state.winner === 'o'){
        //player 1

        console.log(state.currentPlayer + ' winner')

        resetBtnPlr1.style.display = 'flex'
        resetBtnPlr2.style.display = 'flex'

        plr1.style.display = 'none'
        plr2.style.display = 'none'

        
    }else{
        // player 2

        console.log(state.currentPlayer + ' winner')

        resetBtnPlr1.style.display = 'flex'
        resetBtnPlr2.style.display = 'flex'

        plr1.style.display = 'none'
        plr2.style.display = 'none'
        
        
        
        
    }

}