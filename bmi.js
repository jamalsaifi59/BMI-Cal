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
