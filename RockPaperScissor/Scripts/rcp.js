let wins = 0;
        let loses = 0;
        let ties = 0;
        function getResult(playerMove){
            
            computerMove = getComputerMove();
            document.querySelector('.js-res').innerHTML = `You played <img src="Images/${playerMove}-img.webp " class="icon"> and computer played <img src="Images/${computerMove}-img.webp" class="icon">`;
            let res = '';
            
            
            if(playerMove === 'Rock' && computerMove === 'Paper'){
                res = 'You lose.';
                loses = loses+1;
            }
            else if (playerMove === 'Paper' && computerMove === 'Scissor'){
                res = 'You lose.';
                loses = loses+1;
            }
            else if (playerMove === 'Scissor' && computerMove === 'Rock'){
                res = 'You lose.';
                loses = loses+1;
            }
            else if(playerMove === computerMove){
                res = 'Tie.';
                ties = ties + 1;
            }
            else{
                res = 'You Win.';
                wins = wins + 1;
            }
            //console.log(`wins:${wins} Loses:${loses} Ties:${ties}`);
            document.querySelector('.js-fin-res').innerHTML = `${res}`;
            document.querySelector('.js-score').innerHTML = `wins:${wins} Loses:${loses} Ties:${ties}`;
            
        }
        function getComputerMove(){
            let computerMove = Math.random();
            let res = '';
            if(computerMove<=(1/3)){
                res = 'Rock';
            }
            else if(computerMove> 1/3 && computerMove<=2/3){
                res = 'Paper';
            }
            else{
                res = 'Scissor';
            }
            return res;
        }