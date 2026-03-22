import { gameBoard } from "./src/components/board.js";
import { currentPlrTimer, switchTimeBar } from "./src/components/currentPlrTimer.js";
import { reset } from "./src/components/reset.js";
// import { draw } from "./src/game/draw.js";
import { checkWin } from "./src/game/win.js";


document.addEventListener('DOMContentLoaded', () => {

    gameBoard()

    if(checkWin() == true){
        console.log('winner')
    }
    
    reset()
    
    // switchTimeBar()
    currentPlrTimer()
    
})