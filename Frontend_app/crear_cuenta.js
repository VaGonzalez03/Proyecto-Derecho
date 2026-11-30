const registerForm = document.getElementById("registerForm");
        const regMsg = document.getElementById("regMsg");
        const cancelBtn = document.getElementById("cancelBtn");

        if (registerForm && regMsg) {
            registerForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const pass = document.getElementById("regPassword").value;
                const conf = document.getElementById("confirmPassword").value;
                const name = document.getElementById("firstName").value.trim();

                if (pass !== conf) {
                    regMsg.textContent = "Las contraseñas no coinciden.";
                    regMsg.className = "msg err";
                    return;
                }

                regMsg.textContent = `Cuenta creada para ${name}.`;
                regMsg.className = "msg ok";
                registerForm.reset();
            });
        }

        if (cancelBtn && regMsg) {
            cancelBtn.addEventListener("click", () => {
                regMsg.textContent = "";
                regMsg.className = "msg";
            });
        }