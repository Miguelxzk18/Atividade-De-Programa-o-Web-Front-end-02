function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = texto;

    if (tipo === "sucesso") {
        mensagem.classList.add("mensagem-sucesso");
        mensagem.classList.remove("mensagem-erro");
    } else if (tipo === "erro") {
        mensagem.classList.add("mensagem-erro");
        mensagem.classList.remove("mensagem-sucesso");
    }
}

function adicionarTarefa() {
    const inputTarefa = document.getElementById("inputTarefa");
    const inputImagem = document.getElementById("inputImagem");
    
    const tarefaTexto = inputTarefa.value.trim();
    const arquivo = inputImagem.files[0];

    if (tarefaTexto.length < 5) {
        mostrarMensagem("Digite uma tarefa com pelo menos 5 caracteres!", "erro");
        return;
    }

    if (arquivo) {
        if (arquivo.type !== "image/png") {
            mostrarMensagem("Por favor, selecione um arquivo do tipo PNG.", "erro");
            inputImagem.value = "";
            return;
        }
        const leitor = new FileReader();
        leitor.onload = function(evento) {
            const urlDaImagem = evento.target.result;
            criarItemDaLista(tarefaTexto, urlDaImagem);
        }
        leitor.readAsDataURL(arquivo);
    } else {
        criarItemDaLista(tarefaTexto, null);
    }

    inputTarefa.value = "";
    inputImagem.value = "";
}

function criarItemDaLista(texto, urlDaImagem) {
    const listaTarefas = document.getElementById("listaTarefas");
    const novaTarefa = document.createElement("li");

    const divConteudo = document.createElement("div");
    divConteudo.classList.add("conteudo-tarefa");

    if (urlDaImagem) {
        const imagem = document.createElement("img");
        imagem.src = urlDaImagem;
        imagem.classList.add("imagem-tarefa");
        divConteudo.appendChild(imagem);
    }

    const textoTarefa = document.createElement("span");
    textoTarefa.textContent = texto;
    divConteudo.appendChild(textoTarefa);

    const divBotoes = document.createElement("div");

    const botaoCima = document.createElement("button");
    botaoCima.innerHTML = "&uarr;";
    botaoCima.classList.add("botao-mover");
    botaoCima.onclick = function() {
        const itemAtual = this.parentElement.parentElement;
        const itemAnterior = itemAtual.previousElementSibling;
        if (itemAnterior) {
            listaTarefas.insertBefore(itemAtual, itemAnterior);
            mostrarMensagem("Ordem da lista alterada.", "sucesso");
        }
    };

    const botaoBaixo = document.createElement("button");
    botaoBaixo.innerHTML = "&darr;";
    botaoBaixo.classList.add("botao-mover");
    botaoBaixo.onclick = function() {
        const itemAtual = this.parentElement.parentElement;
        const itemSeguinte = itemAtual.nextElementSibling;
        if (itemSeguinte) {
            listaTarefas.insertBefore(itemSeguinte, itemAtual);
            mostrarMensagem("Ordem da lista alterada.", "sucesso");
        }
    };

    const botaoEditar = document.createElement("button");
    botaoEditar.textContent = "Editar";
    botaoEditar.classList.add("botao-editar");
    botaoEditar.onclick = function() {
        if (botaoEditar.textContent === "Editar") {
            const inputEdicao = document.createElement("input");
            inputEdicao.type = "text";
            inputEdicao.value = textoTarefa.textContent;
            inputEdicao.classList.add("input-edicao");
            divConteudo.replaceChild(inputEdicao, textoTarefa);
            botaoEditar.textContent = "Salvar";
        } else {
            const inputEdicao = divConteudo.querySelector(".input-edicao");
            if (inputEdicao.value.trim().length < 5) {
                alert("A tarefa deve ter pelo menos 5 caracteres!");
                return;
            }
            textoTarefa.textContent = inputEdicao.value.trim();
            divConteudo.replaceChild(textoTarefa, inputEdicao);
            botaoEditar.textContent = "Editar";
            mostrarMensagem("Tarefa editada com sucesso!", "sucesso");
        }
    };

    const botaoExcluir = document.createElement("button");
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.classList.add("botao-excluir");
    botaoExcluir.onclick = function() {
        this.parentElement.parentElement.remove();
        mostrarMensagem("Tarefa excluída com sucesso!", "sucesso");
    };

    divBotoes.appendChild(botaoCima);
    divBotoes.appendChild(botaoBaixo);
    divBotoes.appendChild(botaoEditar);
    divBotoes.appendChild(botaoExcluir);

    novaTarefa.appendChild(divConteudo);
    novaTarefa.appendChild(divBotoes);

    listaTarefas.appendChild(novaTarefa);
    mostrarMensagem("Tarefa adicionada com sucesso!", "sucesso");
}