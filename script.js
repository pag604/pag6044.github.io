const pokemon1 = document.getElementById("pokemon1");
const pokemon2 = document.getElementById("pokemon2");

const img1 = document.getElementById("img1");
const img2 = document.getElementById("img2");

const resultado = document.getElementById("resultado");

// Cargar Pokémon
async function cargarPokemon() {
    for (let i = 1; i <= 151; i++) {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${i}`);
        const data = await res.json();

        const op1 = document.createElement("option");
        op1.value = data.id;
        op1.textContent = data.name;

        const op2 = op1.cloneNode(true);

        pokemon1.appendChild(op1);
        pokemon2.appendChild(op2);
    }

    actualizarImagen(1);
    actualizarImagen(2);
}

cargarPokemon();

// Actualizar imágenes
pokemon1.addEventListener("change", () => actualizarImagen(1));
pokemon2.addEventListener("change", () => actualizarImagen(2));

async function actualizarImagen(num) {
    const id = num === 1 ? pokemon1.value : pokemon2.value;
    const img = num === 1 ? img1 : img2;

    const p = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(r => r.json());
    img.src = p.sprites.front_default; // más pequeño
}

// Batalla
document.getElementById("batallar").addEventListener("click", async () => {
    resultado.textContent = "Calculando...";

    const id1 = pokemon1.value;
    const id2 = pokemon2.value;

    if (id1 === id2) {
        resultado.textContent = "Elige dos Pokémon diferentes.";
        return;
    }

    const p1 = await fetch(`https://pokeapi.co/api/v2/pokemon/${id1}`).then(r => r.json());
    const p2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${id2}`).then(r => r.json());

    const hp1 = p1.stats[0].base_stat;
    const hp2 = p2.stats[0].base_stat;
    const atk1 = p1.stats[1].base_stat;
    const atk2 = p2.stats[1].base_stat;

    const poder1 = hp1 + atk1;
    const poder2 = hp2 + atk2;

    let ganador = "";
    if (poder1 > poder2) ganador = p1.name.toUpperCase();
    else if (poder2 > poder1) ganador = p2.name.toUpperCase();
    else ganador = "EMPATE";

    resultado.innerHTML = `
        <h2>Resultado</h2>
        <p>${p1.name} (HP:${hp1} + ATK:${atk1})</p>
        <p>VS</p>
        <p>${p2.name} (HP:${hp2} + ATK:${atk2})</p>
        <br>
        <h3>🔥 GANADOR: ${ganador} 🔥</h3>
    `;

    // Guardar en servidor
    await fetch("/guardar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            pokemon1: p1.name,
            pokemon2: p2.name,
            ganador: ganador,
            fecha: new Date().toISOString()
        })
    });
});
