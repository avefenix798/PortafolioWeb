document.addEventListener('mousemove', function(e) {
    // Crear elemento span para la estrella
    let star = document.createElement('span');
    star.className = 'star';
    star.innerHTML = '✦'; // Carácter especial de estrella

    // Posicionar la estrella en la ubicación del mouse
    star.style.left = e.pageX + 'px';
    star.style.top = e.pageY + 'px';

    // Añadir aleatoriedad en tamaño y color
    star.style.color = `hsl(${Math.random() * 360}, 100%, 75%)`;
    star.style.fontSize = Math.random() * 20 + 10 + 'px';

    document.body.appendChild(star);

    // Eliminar la estrella después de la animación para no saturar el DOM
    setTimeout(() => {
        star.remove();
    }, 1000);
});
