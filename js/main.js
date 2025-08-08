const url = "https://pokeapi.co/api/v2/pokemon?limit=500&offset=0";
const pokemonList = document.getElementById("app-list");

// 

function convertPokemonToLi(pokemon){
    return `
        <li class="pokemon ${pokemon.types[0].type.name}">
            <p class="name-pokemon" id="name-pokemon">${pokemon.name}</p>
            <p class="name-type ${pokemon.types[0].type.name}">${pokemon.types[0].type.name}</p>
            <a class="" href="https://pokemon.fandom.com/pt-br/wiki/${pokemon.name}" target="_blank">
                <img class="img-pokemon" id="img-pokemon" src="${pokemon.sprites.other.dream_world.front_default}" alt="Gengar">
            </a>
            
        </li>
    `;
}

function getPokemonsDetails(pokemon) {
    return fetch(pokemon.url)
        .then((response) => response.json())
}

fetch(url)
    .then((response) => response.json())
    .then((jsonresponse) => jsonresponse.results)
    .then((list) => list.map(getPokemonsDetails))
    .then((details) => Promise.all(details))
    .then((newList) => pokemonList.innerHTML = newList.map(convertPokemonToLi).join(""))
    .catch((error) => console.log(error))