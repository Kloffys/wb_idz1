document.querySelectorAll(".region").forEach(region => {
    region.addEventListener("click", () => {
        alert("Ви вибрали: " + region.id);
    });
});
