document.body.style.backgroundColor = 'grey';
const container = document.getElementById('container');
container.style.backgroundColor = 'white';
const containerSquare = 700;
container.style.width = `${containerSquare}px`;
container.style.height = `${containerSquare}px`;
container.style.margin = '0 auto';
container.style.display = 'flex';
container.style.flexWrap = 'wrap';
const getRandomHexColor = () => {
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);
    return `#${randomColor.padStart(6, '0')}`;
    };


// create a function that takes a number, squares it and outputs that many divs in a parent div
// apply display flex to child divs, and flex wrap them
function square(num) {
    if (Number.isInteger(num) && num > 0) {
        // the square of num (num * num)
        num *=num;
        // iterates num^2 times, appending child div to parent div each time
        for (let i = 0; i < num; i++) {
            const child = document.createElement('div');
            // formula that automatically calculates width and height of child div
            // square root num to reverse the square of num, which returns normal num
            const childSquare = 1/Math.sqrt(num) * containerSquare;
            child.style.width = `${childSquare}px`;
            child.style.height = `${childSquare}px`;
            let opacity = 0.1;
            child.style.opacity = `${opacity}`;        
            child.style.backgroundColor = 'black';
            child.style.boxSizing = 'border-box';

            // child.style.border = '3px solid blue'
            // grid bgColor changes when mouse enters
            child.addEventListener('mouseenter', () => {
                child.style.backgroundColor = `${getRandomHexColor()}`;
            })
            // add event listener on child div
            // make if statement that if mouseenter occurs, increase opacity by 10%
            child.addEventListener('mouseenter', () => {
                if (true) {
                    opacity += 0.1;
                    child.style.opacity = `${opacity}`
                }
            })
            container.appendChild(child)

            const btn = document.getElementById('btn');
            btn.addEventListener('click', () => {
                container.removeChild(child);
            })
        }
    }
}

const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
    let newValue = +prompt('Enter a integer between 2 and 100.', '16');
    if (Number.isInteger(newValue) && newValue >= 2) {
        square(newValue);
    } else {
        square(16)
    }
})

// runs the function that creates the grid on page load
square(16)

