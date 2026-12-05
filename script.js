
// ============================================================
// CONEXÃO COM O SUPABASE
// ============================================================

const SUPABASE_URL = "https://hwpohrsxdvfqulffdsau.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_GV16uWGtXrN8cqU-iANX8Q_yatJbH9S";

const supabaseClient = supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

async function carregarProdutos() {

    const listaProdutos = document.getElementById("listaProdutos");

    const { data, error } = await supabaseClient
        .from("produto")
        .select("*");

    console.log("PRODUTOS:", data);
    console.log("ERRO:", error);

    if (error) {
        listaProdutos.innerHTML = "Erro ao carregar produtos.";
        console.error(error);
        return;
    }

    listaProdutos.innerHTML = "";

    data.forEach(produto => {

        listaProdutos.innerHTML += `
            <div class="card-produto">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <p>Preço: R$ ${Number(produto.preco).toFixed(2).replace(".", ",")}</p>
                <p>Categoria: ${produto.categoria || "Não informada"}</p>
                <p>Cidade: ${produto.cidade || "Não informada"}</p>
               <img src="${produto.imagem_url}" alt="${produto.titulo}" style="width: 180px; height: 140px; object-fit: cover; border-radius: 8px;">
            </div>
        `;

    });

}

carregarProdutos();
