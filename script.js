const loginBtn = document.getElementById("login");
let isLoginOpen = false;
loginBtn.addEventListener("click", () => {
    openLogin();
    console.log("Login button clicked");
});


function openLogin() {
    if (!isLoginOpen){
    const loginDiv = document.createElement("div");
    loginDiv.innerHTML = `
    <div class="loginDiv">
        <h1 class="loginHeader">Sign Up</h1>
        <form class="loginForm">
            <input type="text" placeholder="First Name" required><br>
            <input type="text" placeholder="Last Name" required><br>
            <input type="email" placeholder="Email" required><br>
            <input type="password" placeholder="Password" required><br>
            <button>Sign Up</button><br>
            <a href="_blank" class=""toLogin>Already have an account? Log in</a>
        </form>
    </div>
    `;
    document.body.appendChild(loginDiv);
    isLoginOpen = true;
    }
    if (isLoginOpen) return;
}