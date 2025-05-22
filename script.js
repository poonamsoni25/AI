document.addEventListener('DOMContentLoaded', () => {
    const letterContainer = document.getElementById('letter-container');
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080', '#008000', '#FFC0CB']; // Vibrant colors

    function createLetter() {
        const char = letters[Math.floor(Math.random() * letters.length)];
        const letterElement = document.createElement('div');
        letterElement.classList.add('letter');
        letterElement.textContent = char;

        // Assign a random color
        letterElement.style.color = colors[Math.floor(Math.random() * colors.length)];

        // Assign a random horizontal position
        letterElement.style.left = Math.random() * 100 + 'vw';

        // Randomize font size slightly
        letterElement.style.fontSize = (Math.random() * 16 + 16) + 'px'; // e.g., 16px to 32px

        letterContainer.appendChild(letterElement);

        animateFall(letterElement);
    }

    function animateFall(letterElement) {
        let speed = Math.random() * 3 + 2; // Random speed between 2 and 5 pixels per frame
        let currentTop = -50; // Initial top position from CSS

        function fall() {
            currentTop += speed;
            letterElement.style.top = currentTop + 'px';

            // If letter is still on screen
            if (currentTop < window.innerHeight) {
                requestAnimationFrame(fall);
            } else {
                // Remove letter when it goes off screen
                letterElement.remove();
            }
        }
        requestAnimationFrame(fall);
    }

    // Start generating letters
    setInterval(createLetter, 200); // Create a new letter every 200ms
});
