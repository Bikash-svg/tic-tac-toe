export const state = {
    blocks: {},
    board: Array(9).fill(null),

    currentPlayer: 'x',
    winner:null,
    isGameOver: false,
    plr1Score: 0,
    plr2Score: 0,

    currentPlrTime: 10,
    timeBar: '',
    isTimeBarOver: false,
    isClicked: false,

    
    
    blockBorder: 'block',
    blockFill: 'blockFill',
}