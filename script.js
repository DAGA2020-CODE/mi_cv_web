function toggleSection(id) {
    const section = document.getElementById(id);
    section.style.display = (section.style.display === "none") ? "block" : "none";
}

// Resaltado dinámico de habilidades
document.addEventListener("DOMContentLoaded", () => {
    const habilidades = document.querySelectorAll(".lista-habilidades li");

    habilidades.forEach(item => {
        item.addEventListener("mouseover", () => {
            item.style.boxShadow = "0 0 10px #00bcd4";
        });

        item.addEventListener("mouseout", () => {
            item.style.boxShadow = "none";
        });
    });
});