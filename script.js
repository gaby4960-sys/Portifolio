
 
emailjs.init({
    publicKey: "bCq-w7-kQVaMV5iNZ"
});
 
const SERVICE_ID = "service_tpxq0ty";
const TEMPLATE_ID = "template_6gbwox9";
 

 
const CHAVE_STORAGE = "mensagensPortfolio";
 
function carregarMensagens() {
    const dados = localStorage.getItem(CHAVE_STORAGE);
 
    if (dados) {
        return JSON.parse(dados);
    }
 
    return [];
}
 
function salvarMensagens(mensagens) {
    localStorage.setItem(
        CHAVE_STORAGE,
        JSON.stringify(mensagens)
    );
}
 
let mensagens = carregarMensagens();
 

 
function criarMensagensTeste() {
    const nomes = [
        "Ana Silva", "Pedro Santos", "Mariana Costa",
        "Lucas Oliveira", "Julia Souza", "Gabriel Lima",
        "Beatriz Alves", "Rafael Pereira", "Laura Rodrigues",
        "Matheus Gomes", "Isabela Martins", "Felipe Rocha",
        "Camila Ribeiro", "João Carvalho", "Sofia Almeida",
        "Bruno Ferreira", "Manuela Dias", "Enzo Barbosa",
        "Clara Nunes", "Daniel Moreira"
    ];
 
    const textos = [
        "Gostei muito do seu portfólio!",
        "Como posso conhecer seus projetos?",
        "Seu trabalho ficou muito interessante.",
        "Gostaria de conversar sobre tecnologia.",
        "Parabéns pelo desenvolvimento do site!",
        "Tenho interesse em conhecer seu trabalho.",
        "O site está bem organizado.",
        "Gostaria de saber mais sobre programação.",
        "Muito bom o resultado do projeto!",
        "Podemos conversar sobre uma parceria?"
    ];
 
    const novasMensagens = [];
 
    for (let i = 0; i < 20; i++) {
        novasMensagens.push({
            id: Date.now() + i,
            nome: nomes[i],
            email: `usuario${i + 1}@exemplo.com`,
            mensagem: textos[i % textos.length],
            data: new Date().toISOString()
        });
    }
 
    return novasMensagens;
}
 

if (localStorage.getItem(CHAVE_STORAGE) === null) {
    mensagens = criarMensagensTeste();
    salvarMensagens(mensagens);
}
 

 
const formulario = document.getElementById("formContato");
 
formulario.addEventListener("submit", async function(event) {
    event.preventDefault();
 
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const aviso = document.getElementById("avisoFormulario");
 
    if (!nome || !email || !mensagem) {
        aviso.textContent = "Preencha todos os campos.";
        return;
    }
 
    const novaMensagem = {
        id: Date.now(),
        nome: nome,
        email: email,
        mensagem: mensagem,
        data: new Date().toISOString()
    };
 
    
    mensagens.push(novaMensagem);
    salvarMensagens(mensagens);
 
    aviso.textContent = "Mensagem salva! Enviando e-mail...";
 
    const dadosEmail = {
        nome: nome,
        email: email,
        mensagem: mensagem
    };
 
    try {
        
        await emailjs.send(
            SERVICE_ID,
            TEMPLATE_ID,
            dadosEmail
        );
 
        aviso.textContent =
            "Mensagem enviada com sucesso! Obrigado pelo contato.";
 
        formulario.reset();
 
    } catch (erro) {
        console.error("Erro no envio do e-mail:", erro);
 
        aviso.textContent =
            "A mensagem foi salva, mas o e-mail não pôde ser enviado. Tente novamente mais tarde.";
    }
});
 

 
const painelAdmin = document.getElementById("painelAdmin");
const botaoAdmin = document.getElementById("botaoAdmin");
const botaoFecharAdmin = document.getElementById("botaoFecharAdmin");
const listaMensagens = document.getElementById("listaMensagens");
const totalMensagens = document.getElementById("totalMensagens");
 

 
function mostrarMensagens() {
    totalMensagens.textContent = mensagens.length;
    listaMensagens.innerHTML = "";
 
    mensagens.forEach(function(item) {
        const elemento = document.createElement("li");
        elemento.className = "list-group-item";
 
        const nome = document.createElement("h5");
        nome.textContent = item.nome;
 
        const email = document.createElement("p");
        email.textContent = item.email;
 
        const texto = document.createElement("p");
        texto.textContent = item.mensagem;
 
        
        const botaoEditar = document.createElement("button");
        botaoEditar.textContent = "Editar";
        botaoEditar.className = "btn btn-sm btn-primary me-2";
        botaoEditar.type = "button";
 
        botaoEditar.addEventListener("click", function() {
            const novoNome = prompt("Digite o novo nome:", item.nome);
 
            if (novoNome === null) return;
 
            const novoEmail = prompt("Digite o novo e-mail:", item.email);
 
            if (novoEmail === null) return;
 
            const novaMensagem = prompt(
                "Digite a nova mensagem:",
                item.mensagem
            );
 
            if (novaMensagem === null) return;
 
            if (
                !novoNome.trim() ||
                !novoEmail.trim() ||
                !novaMensagem.trim()
            ) {
                alert("Preencha todos os campos.");
                return;
            }
 
            item.nome = novoNome.trim();
            item.email = novoEmail.trim();
            item.mensagem = novaMensagem.trim();
 
            salvarMensagens(mensagens);
            mostrarMensagens();
 
            alert("Mensagem editada com sucesso!");
        });
 
        
        const botaoExcluir = document.createElement("button");
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "btn btn-sm btn-danger";
        botaoExcluir.type = "button";
 
        botaoExcluir.addEventListener("click", function() {
            const confirmar = confirm(
                "Tem certeza que deseja excluir esta mensagem?"
            );
 
            if (confirmar) {
                mensagens = mensagens.filter(function(mensagem) {
                    return mensagem.id !== item.id;
                });
 
                salvarMensagens(mensagens);
                mostrarMensagens();
            }
        });
 
        elemento.appendChild(nome);
        elemento.appendChild(email);
        elemento.appendChild(texto);
        elemento.appendChild(botaoEditar);
        elemento.appendChild(botaoExcluir);
 
        listaMensagens.appendChild(elemento);
    });
}
 

 
botaoAdmin.addEventListener("click", function() {
    mostrarMensagens();
 
    painelAdmin.hidden = false;
 
    painelAdmin.scrollIntoView({
        behavior: "smooth"
    });
});
 

 
botaoFecharAdmin.addEventListener("click", function() {
    painelAdmin.hidden = true;
});