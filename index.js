// EVENT LISTENERS
const themeToggle = document.querySelector('.themeToggle');
const displayText = document.querySelector('.displayText');
const reset = document.querySelector('.reset');
const del = document.querySelector('.del');
const equalTo = document.querySelector('.equalTo');
const click = document.querySelector('.click');
const btns = document.querySelectorAll('.btn');


const themes = ['darkTheme', 'lightTheme', 'purpleTheme']
themeToggle.addEventListener('input', (event) => {
    const value = parseInt(event.target.value);
    document.body.classList.remove(...themes)
    document.body.classList.add(themes[value -1])
})


//  CALCULATOR LOGIC
btns.forEach(btn => {
    btn.addEventListener('click', event => {
        if (displayText.innerHTML === '0') {
            displayText.textContent = ""
        }
        displayText.textContent += btn.innerHTML
    })
});

reset.addEventListener('click', () => {
    clearDisplay()
})

equalTo.addEventListener('click', () => {
    calculate()
})

del.addEventListener('click', () => {
    if(displayText.innerHTML.length === 1 ) {
        displayText.innerHTML = '0'
    }
    else if (displayText.innerHTML.length > 1) {
        deleteLastInput()
    }
})


// FUNCTIONS
const calculate = () => {
    try {
        let expression = displayText.innerHTML
            .replace(/,/g, '')   // remove commas
            .replace(/x/g, '*')  // replace ×
            .replace(/÷/g, '/'); // replace ÷
        result = eval(expression);
        clearDisplay()
        displayText.innerHTML = Number(result).toLocaleString();
    }

    catch (err) {
        displayText.innerHTML ='Error'
    }
}

const clearDisplay = () => {
    displayText.textContent = "0"
}

const deleteLastInput = () => {
    displayText.innerHTML = displayText.innerHTML.slice(0,-1)

}