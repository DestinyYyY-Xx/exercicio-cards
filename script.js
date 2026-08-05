let items = [
     {
        title: "titulo 1",
        content: "conteudo 1"
    },

    {
        title: "titulo 2",
        content: "conteudo 2"
    },
            
    {
        title: "titulo 3",
        content: "conteudo 3"
    },
]

//contador, condição de parada, posição no loop
for (let contador = 0; contador < items.length; contador++) {
    
    let card = document.createElement("div")
    card.className = "card"

    let h2 = document.createElement("h2")
    h2.textContent = items[contador].title

    let p = document.createElement("p")
    p.textContent = items[contador].content

    card.appendChild(h2)
    card.appendChild(p)

    let container = document.getElementById("container")

    container.appendChild(card)
}


