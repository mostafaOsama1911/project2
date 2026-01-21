document.addEventListener("DOMContentLoaded", function() {

    // ========================
    // Signup
    // ========================
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
        signupForm.addEventListener("submit", async function(e) {
            e.preventDefault();

            // قراءة القيم من الفورم
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const birthdate = document.getElementById("birthdate").value;
            const password = document.getElementById("password").value.trim();

            // تحقق من تعبئة كل الحقول
            if (!name || !email || !birthdate || !password) {
                alert("Please fill all fields!");
                return;
            }

            try {
                // إرسال البيانات للباك اند على بورت 3000
                const response = await fetch("http://localhost:3000/auth/signup", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, birthdate, password })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Signup successful! Please login.");
                    signupForm.reset();
                    window.location.href = "login.html";
                } else {
                    alert(data.message || "Signup failed!");
                }

            } catch (err) {
                console.error("Signup error:", err);
                alert("Error connecting to server!");
            }
        });
    }

    // ========================
    // Login
    // ========================
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", async function(e) {
            e.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value.trim();

            if (!email || !password) {
                alert("Please enter valid credentials!");
                return;
            }

            try {
                // إرسال بيانات login للباك اند على بورت 3000
                const response = await fetch("http://localhost:3000/auth/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password })
                });

                if (!response.ok) {
                    alert("Invalid login data");
                    document.getElementById("password").value = "";
                    return;
                }

                const data = await response.json();
                alert("Login successfully!");
                sessionStorage.setItem("userEmail", email);
                loginForm.reset();
                window.location.href = "home.html";

            } catch (err) {
                console.error("Login error:", err);
                alert("Error connecting to server!");
            }
        });
    }

});