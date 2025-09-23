var rateLimit = 
{
    clickCount : 0,
    firstClickTime : null
}

async function loadBorzoi(amount) {
    const now = Date.now();

    if (!rateLimit.firstClickTime || now - rateLimit.firstClickTime > WINDOW_MS) 
    {
        rateLimit.firstClickTime = now;
        rateLimit.clickCount = 0;
    }

    if (rateLimit.clickCount >= MAX_CLICKS) 
    {
        showRateLimitToast("You are being rate limited! Please slow down.");
        return;
    }

    rateLimit.clickCount++;

    try 
    {
        const gallery = document.getElementById("borzoi-gallery");
  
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