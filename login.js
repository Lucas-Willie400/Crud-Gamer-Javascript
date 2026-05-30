// Credenciais padrão para teste
const CREDENTIALS = {
    user: "admin",
    pass: "1234"
};

// Se o usuário já estiver logado, redireciona direto para o CRUD (segunda página)
if (localStorage.getItem('gamer_logged_in') === 'true') {
    window.location.href = 'index.html';
}

function handleLogin() {
    const userIn = document.getElementById('username').value.trim();
    const passIn = document.getElementById('password').value;
    const errorBox = document.getElementById('error-box');

    if (userIn === CREDENTIALS.user && passIn === CREDENTIALS.pass) {
        errorBox.style.display = 'none';

        // Salva o estado de login
        localStorage.setItem('gamer_logged_in', 'true');

        // Redireciona para a segunda página (CRUD)
        window.location.href = 'index.html';
    } else {
        errorBox.style.display = 'block';
        errorBox.innerHTML = "❌ Nickname ou Senha incorretos!";
    }
}