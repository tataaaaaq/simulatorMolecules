let concentracao = parseInt(prompt("Concentração inicial (quantidade de moléculas de reagentes)"));
    let reagentes = [];
    let produtos = [];

    let minT = 500;   // intervalo mínimo (ms)
    let maxT = 10000; // intervalo máximo (ms)
    let tReacao;
    let intervalo1;

    criaReagentesIniciais(concentracao);

    // Função de mover e colisão contínua
    setInterval(() => {
        moverReagente();
        moverProduto();
        verificaColisaoBolinhas();
    }, 20);

    // Inicia a reação
    atualizaIntervalo();

    function criaReagentesIniciais(qtd) {
        for (let i = 0; i < qtd; i++) criaReagente();
    }

    function criaReagente() {
        let x = Math.trunc(Math.random() * 375);
        let y = Math.trunc(Math.random() * 375);

        let novaDiv = document.createElement("div");
        novaDiv.className = "bolinha reagente";
        novaDiv.style.left = x + "px";
        novaDiv.style.top = y + "px";

        document.getElementById("container").appendChild(novaDiv);

        let vx = (Math.random() * 2 - 1) * 2;
        let vy = (Math.random() * 2 - 1) * 2;
        reagentes.push({ x, y, vx, vy, novaDiv });
    }

    function reacao() {
        if (reagentes.length > 0) {
            let r = reagentes.pop();
            r.novaDiv.classList.remove("reagente");
            r.novaDiv.classList.add("produto");
            produtos.push(r);

            atualizaIntervalo(); // atualiza velocidade da reação
        } else {
            clearInterval(intervalo1);
            alert("A reação acabou");
        }
    }

    function atualizaIntervalo() {
        tReacao = minT + (maxT - minT) * (1 - reagentes.length / concentracao);
        if (intervalo1) clearInterval(intervalo1);
        intervalo1 = setInterval(reacao, tReacao);
    }

    function moverReagente() {
            for (let i = 0; i < reagentes.length; i++) {
                let r = reagentes[i];

                r.x += r.vx;
                r.y += r.vy;

                verificaColisaoBorda(r);

                r.novaDiv.style.left = r.x + "px";
                r.novaDiv.style.top = r.y + "px";
            }
        }

    function moverProduto() {
            for (let i = 0; i < produtos.length; i++) {
                let r = produtos[i];

                r.x += r.vx;
                r.y += r.vy;

                verificaColisaoBorda(r);

                r.novaDiv.style.left = r.x + "px";
                r.novaDiv.style.top = r.y + "px";
            }
        }

    function verificaColisaoBorda(r) {
            const min = 0;
            const max = 375;

            if (r.x <= min) {
                r.x = min;   // evita que fique "fora"
                r.vx *= -1;  // inverte direção horizontal
            } else if (r.x >= max) {
                r.x = max;
                r.vx *= -1;
            }

            if (r.y <= min) {
                r.y = min;
                r.vy *= -1;  // inverte direção vertical
            } else if (r.y >= max) {
                r.y = max;
                r.vy *= -1;
            }
        }

    function verificaColisaoBolinhas() {
            let bolinhas = reagentes.concat(produtos);
            for (let i = 0; i < bolinhas.length; i++) {
                for (let j = i + 1; j < bolinhas.length; j++) {
                    let A = bolinhas[i];
                    let B = bolinhas[j];
                    colidir(A, B);
                }
            }
        }

    function colidir(a, b) {//aquilo q a gnt viu em matematica, distancia entre pontos (mds)
            let dx = b.x - a.x;
            let dy = b.y - a.y;
            let distancia = Math.sqrt(dx * dx + dy * dy);

            const raioTotal = 25; //o valor das bolinhas e fixo nesse caso 

            if (distancia >= raioTotal) return;//se for maior, nao colidiu, ent n faz nd

            //trocar valores das variaveis (eu me lembro dessa aula)
            let tempX = a.vx;
            let tempY = a.vy;

            a.vx = b.vx;
            a.vy = b.vy;

            b.vx = tempX;
            b.vy = tempY;

            //separa as bolinhas pra n sobrepor
            let overlap = raioTotal - distancia;

            let nx = dx / distancia;
            let ny = dy / distancia;

            a.x -= nx * overlap / 2;
            a.y -= ny * overlap / 2;

            b.x += nx * overlap / 2;
            b.y += ny * overlap / 2;

        }

