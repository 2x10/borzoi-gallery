function showRateLimitToast(message) 
{
    const toast = document.getElementById("rate-limit-toast");
    toast.id = "rate-limit-toast";
    toast.textContent = message + " ";

    let button = document.createElement('button')
    button.innerHTML = "X"
    button.addEventListener("click", function()
    {
        toast.classList.remove("show");
    })

    setTimeout(() => {
        toast.classList.remove("show");
    }, 5000);

    toast.appendChild(button)

    toast.classList.add("show");

    document.body.appendChild(toast)
}

