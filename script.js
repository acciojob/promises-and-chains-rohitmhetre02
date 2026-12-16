
const form = document.getElementById("form");

const ageInput = document.getElementById("age");
const nameInput = document.getElementById("name");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const age = ageInput.value.trim();
    const name = nameInput.value.trim();

    // Validation
    if (age === "" || name === "" || Number(age) <= 0) {
        alert("Please enter valid details.");
        return;
    }

    // Promise
    const checkAge = new Promise((resolve, reject) => {

        setTimeout(() => {

            if (Number(age) > 18) {
                resolve(`Welcome, ${name}. You can vote.`);
            } else {
                reject(`Oh sorry ${name}. You aren't old enough.`);
            }

        }, 4000);

    });

    // Promise handling
    checkAge
        .then((message) => {
            alert(message);
        })
        .catch((error) => {
            alert(error);
        });

});
