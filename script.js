// Banco de dados simulado
let players = JSON.parse(localStorage.getItem('gamer_crud_players')) || [
    { id: 1, name: "XxFallen_Ang3lxX", game: "Counter-Strike 2", role: "Sniper" },
    { id: 2, name: "SlayerCat", game: "World of Warcraft", role: "Tanque" }
];

const nameInput = document.getElementById('player-name');
const gameInput = document.getElementById('fav-game');
const roleInput = document.getElementById('player-role');
const idInput = document.getElementById('player-id');
const btnSave = document.getElementById('btn-save');
const tableBody = document.getElementById('player-table-body');

function renderTable() {
    tableBody.innerHTML = '';

    if (players.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: #6b21a8;">Nenhum jogador recrutado na guilda.</td></tr>`;
        return;
    }

    players.forEach(player => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
                    <td>${player.name}</td>
                    <td>${player.game}</td>
                    <td>${player.role}</td>
                    <td class="actions-cell">
                        <button class="btn btn-warning" onclick="editPlayer(${player.id})">Editar</button>
                        <button class="btn btn-danger" onclick="deletePlayer(${player.id})">Excluir</button>
                    </td>
                `;
        tableBody.appendChild(tr);
    });

    localStorage.setItem('gamer_crud_players', JSON.stringify(players));
}

function savePlayer() {
    const name = nameInput.value.trim();
    const game = gameInput.value.trim();
    const role = roleInput.value;
    const id = idInput.value;

    if (!name || !game) {
        alert("Preencha todos os campos antes de iniciar a partida!");
        return;
    }

    if (id) {
        players = players.map(player => {
            if (player.id == id) {
                return { ...player, name, game, role };
            }
            return player;
        });
        btnSave.innerText = "Adicionar Player";
    } else {
        const newPlayer = {
            id: Date.now(),
            name,
            game,
            role
        };
        players.push(newPlayer);
    }

    clearForm();
    renderTable();
}

function editPlayer(id) {
    const player = players.find(p => p.id === id);
    if (player) {
        idInput.value = player.id;
        nameInput.value = player.name;
        gameInput.value = player.game;
        roleInput.value = player.role;
        btnSave.innerText = "Salvar Alterações";
        nameInput.focus();
    }
}

function deletePlayer(id) {
    if (confirm("Tem certeza que deseja banir esse player da tabela?")) {
        players = players.filter(player => player.id !== id);
        renderTable();
        if (idInput.value == id) clearForm();
    }
}

function clearForm() {
    idInput.value = '';
    nameInput.value = '';
    gameInput.value = '';
    roleInput.value = 'Suporte';
    btnSave.innerText = "Adicionar Player";
}

function logout() {
    // Remove a credencial e manda o usuário de volta para a primeira página
    localStorage.removeItem('gamer_logged_in');
    window.location.href = 'login.html';
}

// Executa ao carregar
renderTable();