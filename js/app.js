// ton code ici

const invader = document.querySelector("#invader");

function handleCLick(event) {
    const pixel = event.currentTarget;
    console.log(pixel);
    pixel.classList.toggle("active");
}



for (let i = 0; i < 64; i++) {

    const pixel = document.createElement("div");
    pixel.classList.add("pixel");

    pixel.addEventListener("click", handleCLick);
    console.log("coucou les choux")
    invader.append(pixel)

}

const formulaireElt = document.querySelector(".configuration");
const sizeGridInput = document.getElementById("sizeGrid");
const sizePixelsInput = document.getElementById("sizePixels");


function handleClickbtnSubmit(event) {
    event.preventDefault()

    const gridValue = parseInt(sizeGridInput.value)
    const pixelSize = parseInt(sizePixelsInput.value);
    invader.innerHTML = "";

    invader.style.display = "grid";
    invader.style.gridTemplateColumns = `repeat(${gridValue}, 1fr)`;
    invader.style.gridTemplateRows = `repeat(${gridValue}, 1fr)`;


    for (let i = 0; i < gridValue * gridValue; i++) {
        const pixel = document.createElement("div");
        pixel.classList.add("pixel");

        
        pixel.style.width = `${pixelSize}px`;
        pixel.style.height = `${pixelSize}px`;

        pixel.addEventListener("click", handleCLick);
        invader.append(pixel)

    }
}
formulaireElt.addEventListener("submit", handleClickbtnSubmit);