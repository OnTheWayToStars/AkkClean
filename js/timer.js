// Timer functionality for 1 hour format
        let totalSeconds = 59 * 60; // 59 minutes = 3540 seconds
        let timerElement = document.getElementById('timer');
        
        function updateTimer() {
            if (totalSeconds <= 0) {
                timerElement.textContent = "00:00";
                timerElement.classList.add('completed');
                clearInterval(timerInterval);
                
                // Update the title when timer ends
                document.querySelector('.timer-title').textContent = 'АКЦИЯ ЗАВЕРШЕНА!';
                return;
            }
            
            let minutes = Math.floor(totalSeconds / 60);
            let seconds = totalSeconds % 60;
            
            // Format with leading zeros
            let formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
            let formattedSeconds = seconds < 10 ? '0' + seconds : seconds;
            
            timerElement.textContent = formattedMinutes + ":" + formattedSeconds;
            totalSeconds--;
            
            // Change color when less than 10 minutes left
            if (totalSeconds < 600) { // 10 minutes = 600 seconds
                timerElement.style.color = '#ff0000';
                timerElement.style.fontWeight = '900';
            }
        }
        
        // Initial call to avoid delay
        updateTimer();
        const timerInterval = setInterval(updateTimer, 1000);