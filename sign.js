let form = document.querySelector("#signupForm")
let family = document.querySelector("#lname")
let name = document.querySelector("#fname")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let goal = document.querySelector("#goal")

form.addEventListener('submit', (e) => {
    e.preventDefault();

    let errorBox = document.getElementById("errorBox");

    function showError(text) {
        errorBox.textContent = text;
        errorBox.classList.add("show");
        setTimeout(() => {
            errorBox.classList.remove("show");
        }, 2000);
    }

    if (!family.value || !name.value || !email.value || !password.value) {
        showError("Заполните все поля!")
        return;
    }

    localStorage.setItem('username', name.value.trim())
    localStorage.setItem('userfamily', family.value.trim())
    localStorage.setItem('usergoal', goal.value)
    localStorage.setItem('useremail', email.value.trim())
    localStorage.setItem('userpassword', password.value)

    window.location.href = "index.html"
})