function getSessao() {
    return JSON.parse(sessionStorage.getItem('usuario_logado'));
}

function setSessao(usuario) {
    sessionStorage.setItem('usuario_logado', JSON.stringify(usuario));
}

function sair() {
    sessionStorage.removeItem('usuario_logado');
    window.location.href = 'login.html';
}

function verificarAcesso(tipoNecessario) {
    const usuario = getSessao();
    if (!usuario || (tipoNecessario && usuario.tipo !== tipoNecessario)) {
        window.location.href = 'login.html';
    }
    return usuario;
}

function listarPerguntas() {
    return JSON.parse(localStorage.getItem('perguntas') || '[]');
}

function cadastrarPergunta(tipo, pergunta, opcoes, gabarito) {
    const perguntas = listarPerguntas();
    const id = Date.now().toString(); 
    perguntas.push({ id, tipo, pergunta, opcoes, gabarito });
    localStorage.setItem('perguntas', JSON.stringify(perguntas));
    return true;
}

function buscarPergunta(id) {
    return listarPerguntas().find(p => p.id === id);
}

function alterarPergunta(id, tipo, pergunta, opcoes, gabarito) {
    let perguntas = listarPerguntas();
    const index = perguntas.findIndex(p => p.id === id);
    if (index !== -1) {
        perguntas[index] = { id, tipo, pergunta, opcoes, gabarito };
        localStorage.setItem('perguntas', JSON.stringify(perguntas));
    }
}

function excluirPergunta(id) {
    let perguntas = listarPerguntas();
    perguntas = perguntas.filter(p => p.id !== id);
    localStorage.setItem('perguntas', JSON.stringify(perguntas));
}

function listarUsuarios() {
    return JSON.parse(localStorage.getItem('usuarios') || '[]');
}

function cadastrarUsuario(nome, login, senha, tipo) {
    const usuarios = listarUsuarios();
    usuarios.push({ nome, login, senha, tipo }); 
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function realizarLogin(login, senha) {
    const usuarios = listarUsuarios();
    const usuario = usuarios.find(u => u.login === login && u.senha === senha);
    if (usuario) {
        setSessao({ nome: usuario.nome, tipo: usuario.tipo });
        return usuario;
    }
    return null;
}