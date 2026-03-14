
const container = document.getElementById("container");
const registerBtn = document.getElementById("register");
const loginBtn = document.getElementById("login");

/* Sign Up button click */
registerBtn.addEventListener("click", () => {
    container.classList.add("active");
});

/* Sign In button click */
loginBtn.addEventListener("click", () => {
    container.classList.remove("active");
});

