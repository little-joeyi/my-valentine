// 1. Tell the computer to find our buttons and the headline
const noBtn = document.getElementById('no-btn');
const yesBtn = document.getElementById('yes-btn');
const heading = document.querySelector('h1');

// 2. This function moves the "No" button to a random spot
noBtn.addEventListener('mouseover', () => {
    // Calculate a random spot on the screen
    // window.innerWidth/Height is the total size of your screen
    const randomX = Math.floor(Math.random() * (window.innerWidth - 120));
    const randomY = Math.floor(Math.random() * (window.innerHeight - 50));
    
    // Teleport the button to those random coordinates!
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

// 3. What happens when they click "Yes"
yesBtn.addEventListener('click', () => {
    // Change the main headline text
    heading.innerHTML = "Yay! Happy Valentine's Day!<3";
    
    // Make the "No" button disappear completely
    noBtn.style.display = 'none';
});