document.addEventListener('DOMContentLoaded', () => {
    
    const formularioContacto = document.querySelector('.form-contacto');

    if (formularioContacto) {
        
        const inputTelefono = document.querySelector('input[name="telefono"]');
        
        if (inputTelefono) {
            inputTelefono.addEventListener('input', function() {
               
                this.value = this.value.replace(/[^0-9+\-\s]/g, '');
            });
        }

        formularioContacto.addEventListener('submit', function(evento) {
            
            evento.preventDefault();

         
            const nombre = document.querySelector('input[name="nombre"]').value.trim();
            const telefono = inputTelefono ? inputTelefono.value.trim() : '';
            const email = document.querySelector('input[name="email"]').value.trim();
            const mensaje = document.querySelector('textarea[name="mensaje"]').value.trim();

            const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
            if (!regexNombre.test(nombre)) {
                alert("Error: Por favor, ingresa un nombre válido (solo letras y espacios).");
                return; 
            }

            if (telefono === "") {
                alert("Error: El número de teléfono no puede estar vacío.");
                return;
            }

            const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!regexEmail.test(email)) {
                alert("Error: Por favor, ingresa un correo electrónico válido.");
                return;
            }

            console.log("--- Nuevo Mensaje de Contacto ---");
            console.log("Nombre:", nombre);
            console.log("Teléfono:", telefono);
            console.log("Email:", email);
            console.log("Mensaje:", mensaje);

            alert(`¡Gracias por contactarnos, ${nombre}!\n\nHemos recibido tu mensaje. Nos pondremos en contacto contigo pronto al número ${telefono} o a tu correo.`);

            formularioContacto.reset();
        });
    }
});

/*Parte del formulario de voluntariado */
document.addEventListener('DOMContentLoaded', () => {
    const formulario = document.querySelector('.volunteer-form');
    
    if (formulario) {
        const inputNombre = document.getElementById('nombre');
        const inputTelefono = document.getElementById('telefono');

        if (inputNombre) {
            inputNombre.addEventListener('input', function() {
                this.value = this.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');
            });
        }
        
        if (inputTelefono) {
            inputTelefono.addEventListener('input', function() {
                this.value = this.value.replace(/[^0-9+\-\s]/g, '');
            });
        }

        formulario.addEventListener('submit', function(evento) {
            evento.preventDefault();
            const nombre = inputNombre ? inputNombre.value : 'Voluntario';
            alert(`¡Gracias por querer unirte, ${nombre}! Solicitud recibida.`);
            formulario.reset();
        });
    }
});

/* Menú Hamburguesa Responsivo */
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            navbar.classList.toggle('nav-active');
        });

        const navLinks = navbar.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('nav-active');
            });
        });
    }
});