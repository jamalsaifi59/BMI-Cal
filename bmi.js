const form = document.querySelector("form")
form.addEventListener("submit", function (e) {
    e.preventDefault()
    const height = parseFloat(document.querySelector('#height').value)
    const weight = parseFloat(document.querySelector('#weight').value)
    const results = document.querySelector('#result')

    if (height === '' || height < 0 || isNaN(height)) {
        results.innerHTML = "please enter a valid number"
    } else if (weight === '' || weight < 0 || isNaN(weight)) {
        results.innerHTML = "please enter a valid number"
    } else {
        const bmi = (weight / ((height / 100) * (height / 100))).toFixed(2);
        results.innerHTML = `Your BMI is ${bmi}`;
    }
})

/// practice code 

const obj = { a: 1, b: 2, c: 3 };

const result = Object.keys(obj).map(key => {
 if (obj[key] % 2 === 0) {
 return key;
 }
});
console.log(result);