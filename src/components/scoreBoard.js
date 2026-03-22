import { state } from "../state.js";

export function score(){

    const p1score = document.querySelector('#p1Score')
    const p2score = document.querySelector('#p2Score')

    
    if(state.winner === 'x'){
        state.plr2Score += 1
        p2score.innerText =  String(state.plr2Score).padStart(2, '0')
    }else{
        state.plr1Score += 1
        p1score.innerText = String(state.plr1Score).padStart(2, '0')
    }
    
}