import { state } from "../state.js"
import { whenClick } from "./ui.js"


export function gameBoard(){

    
    const gameBoardUpdate = document.querySelector('.gameBoard')

    // difining the board block height and width

    const rows = 3
    const cols = 3


    const blocks = {}

    state.blocks = blocks
    
    for(let row = 0; row < rows; row++){
        for(let col = 0; col < cols; col++){
            
            const block = document.createElement('button')
            block.classList.add(state.blockBorder)
            block.dataset.index = row * cols + col     // very important
            gameBoardUpdate.appendChild(block)
            blocks[ `${row}-${col}` ] = block // positioning in a order
            
            // block.innerText = block.dataset.index

            
            
            block.addEventListener('click', () => {
                if(state.isGameOver){
                    console.log('please reset')
                    return
                }else{
                    whenClick(block.dataset.index)
                }
            })
            
            
        }

    }
    
}


export function clearBoard(){

    state.board = Array(9).fill(null)

    const cell = document.querySelectorAll('.block')

    cell.forEach(cell => {
        cell.innerHTML = ''
    })
    
}