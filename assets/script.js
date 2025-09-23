async function loadDogs(amount) {
    const gallery = document.getElementById("dog-gallery");
    
    gallery.innerHTML = ""; 

    const response = await fetch("https://dog.ceo/api/breed/borzoi/images/random/" + amount);
    const data = await response.json();
    data.message.forEach(url => 
    {
        const img = document.createElement("img");
        img.src = url;
        img.alt = "Funny dog";
        gallery.appendChild(img);
    });
}

loadDogs(10);