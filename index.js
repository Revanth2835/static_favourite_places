const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');
const increaseBtn = document.getElementById('increaseBtn');
const counterLabel = document.getElementById('counter');

let counter = 0;

decreaseBtn.onclick = () => {
    counter--;
    counterLabel.textContent = counter;
}

resetBtn.onclick = () => {
    counter = 0;
    counterLabel.textContent = counter;
}

increaseBtn.onclick = () => {
    counter++;
    counterLabel.textContent = counter;
}