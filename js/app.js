// ton code ici

const invader = document.querySelector("#invader");

for (let i=0; i < 64 * 64; i++) {
    
const pixel = document.createElement("div");
pixel.classList.add("pixel",`pixel-${i}`);
invader.append(pixel)
}

