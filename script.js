let btn = document.querySelector("button");
let txtfield = document.querySelector("input");
let output = document.querySelector(".output")

btn.addEventListener("click", function(event) {
    event.preventDefault();
    let txt = txtfield.value;
    console.log(txt);
    getYodaWord(txt)
    getPokemonData(name)
});


async function getYodaWord(txt) {
    const url = "https://api.funtranslations.com/translate/yoda.json?text=" + encodeURIComponent(txt);
    const response = await fetch(url); 

    const data = await response.json();
    console.log(data)
    output.innerHTML = "translation: " + data.contents.translated;
  
}

async function getPokemonData(name) {
    const url = 'https://pokeapi.co/api/v2/pokemon/' + Math.ceil(Math.random() * 150)
    const response = await fetch(url);

    const data = await response.json()
    console.log(data);

    let image = document.createElement("img")
    image.src = data.sprites.front_default


    document.querySelector("body").appendChild(image);
}

getPokemonData()

