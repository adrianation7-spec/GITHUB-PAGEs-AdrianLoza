// Esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {
    const dishCards = document.querySelectorAll(".dish-card");

    dishCards.forEach(card => {
        card.addEventListener("click", () => {
            // Verificar si ya existe una caja de curiosidad en esta tarjeta
            const existingBox = card.querySelector(".curiosity-box");
            
            if (existingBox) {
                // Si ya existe, se remueve (Efecto toggle)
                existingBox.remove();
            } else {
                // Limpiar cualquier otra caja de curiosidad abierta en la página
                document.querySelectorAll(".curiosity-box").forEach(box => box.remove());

                // Obtener el dato guardado en el atributo 'data-curiosity'
                const curiosityText = card.getAttribute("data-curiosity");

                // Crear el elemento dinámico
                const curiosityBox = document.createElement("div");
                curiosityBox.className = "curiosity-box";
                curiosityBox.innerHTML = `<strong>💡 ¿Sabías qué?</strong> ${curiosityText}`;

                // Inyectarlo en la sección de contenido de la tarjeta
                card.querySelector(".dish-content").appendChild(curiosityBox);
            }
        });
    });
});