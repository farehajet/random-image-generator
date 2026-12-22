let randomImg = document.getElementById("randomImage");
let generatBtn = document.getElementById("generateBtn");


async function fatchBMW(){
    const BMW = await fetch("https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=BMW%20cars&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url&iiurlwidth=600&format=json&origin=*");
    const data = await BMW.json();
    let pages = Object.values(data.query.pages);
    let randomIndex = Math.floor(Math.random() * pages.length);

    randomImg.src = pages[randomIndex].imageinfo[0].thumburl;
}



generatBtn.addEventListener("click",fatchBMW);