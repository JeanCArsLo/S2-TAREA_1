document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Lucide Icons
    lucide.createIcons();

    // Referencias del DOM
    const form = document.getElementById('registroForm');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    const eyeIcon = document.getElementById('eyeIcon');
    const btnSubmit = document.getElementById('btnSubmit');

    // 1. Funcionalidad: Mostrar/Ocultar Contraseña
    togglePasswordBtn.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        
        // Cambiar el icono dinámicamente
        if (type === 'text') {
            eyeIcon.setAttribute('data-lucide', 'eye-off');
        } else {
            eyeIcon.setAttribute('data-lucide', 'eye');
        }
        // Refrescar los iconos para que Lucide renderice el nuevo
        lucide.createIcons();
    });

    // 2. Validación de Formulario en tiempo real
    const inputs = form.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            validarCampo(input);
        });
    });

    function validarCampo(input) {
        const parent = input.closest('.form-group');
        const errorSpan = parent.querySelector('.error-text');
        
        if (!input.checkValidity()) {
            parent.classList.add('has-error');
            if (input.type === 'email') {
                errorSpan.textContent = 'Ingresa un correo electrónico válido.';
            } else if (input.type === 'password') {
                errorSpan.textContent = 'Debe tener al menos 8 caracteres.';
            } else {
                errorSpan.textContent = 'Este campo es obligatorio.';
            }
            return false;
        } else {
            parent.classList.remove('has-error');
            if(errorSpan) errorSpan.textContent = '';
            return true;
        }
    }

    // 3. Manejo del Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let esValido = true;

        inputs.forEach(input => {
            if (!validarCampo(input)) {
                esValido = false;
            }
        });

        if (esValido) {
            // Simulamos el estado de carga (Loading State)
            const btnText = btnSubmit.querySelector('span');
            const originalText = btnText.textContent;
            
            btnSubmit.innerHTML = `<i data-lucide="loader" class="spin"></i> Procesando...`;
            btnSubmit.disabled = true;
            lucide.createIcons();

            // Simular petición a API
            setTimeout(() => {
                btnSubmit.style.backgroundColor = 'var(--status-success)';
                btnSubmit.innerHTML = `<i data-lucide="check-circle"></i> Entorno Configurado`;
                lucide.createIcons();
                
                setTimeout(() => {
                    form.reset();
                    btnSubmit.style.backgroundColor = '';
                    btnSubmit.innerHTML = `<span>Crear cuenta</span><i data-lucide="arrow-right"></i>`;
                    btnSubmit.disabled = false;
                    lucide.createIcons();
                }, 2000);
            }, 1500);
        }
    });
});