let clickCount = 0;
const MAX_CLICKS = 50;
const WINDOW_MS = 120 * 1000;
let firstClickTime = null;

async function loadBorzoi(amount) {
    const now = Date.now();

    if (!firstClickTime || now - firstClickTime > WINDOW_MS) 
    {
        firstClickTime = now;
        clickCount = 0;
    }

    if (clickCount >= MAX_CLICKS) 
    {
        showRateLimitToast("You are being rate limited! Please slow down.", 4000);
        return;
    }

    clickCount++;

    try 
    {
        const gallery = document.getElementById("borzoi-gallery");
        const button = document.getElementById("borzoi-button")
        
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
    catch (err)
    {
        console.error(err)
    }
}

document.addEventListener("DOMContentLoaded", () => 
{
    loadBorzoi(24);
})

function showRateLimitToast(message, duration) {
    const toast = document.getElementById("rate-limit-toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => 
    {
        toast.classList.remove("show");
    }, duration);
}

