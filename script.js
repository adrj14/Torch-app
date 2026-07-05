let isOn = false;

function toggleTorch() {

    const torch = document.getElementById("torch");
    const status = document.getElementById("status");
    const light = document.getElementById("light");
    const button = document.getElementById("toggleBtn");

    isOn = !isOn;

    if (isOn) {
        torch.classList.add("on");
        light.classList.add("active");
        status.textContent = "Torch is ON";
        button.textContent = "⏻ OFF";
    } else {
        torch.classList.remove("on");
        light.classList.remove("active");
        status.textContent = "Torch is OFF";
        button.textContent = "⏻ ON";
    }
}