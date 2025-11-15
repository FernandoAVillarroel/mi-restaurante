// ========================================
// SCRIPT.JS - CON IMÁGENES LOCALES
// ========================================

const { createApp } = Vue;

const app = createApp({
    
    data() {
        return {
            
            // === CONTROL DE NAVEGACIÓN ===
            vista_inicio: true,
            vista_menu: false,
            vista_pedidos: false,
            vista_reservas: false,
            vista_resenas: false,
            vista_nosotros: false,

            // === DATOS DEL MENÚ - CON IMÁGENES LOCALES ===
            platosMenu: [
                // ENTRADAS
                {
                    id: 1,
                    nombre: 'Empanadas Santiagueñas',
                    precio: 3200,
                    descripcion: 'Tradicionales empanadas de carne, jugosas y sabrosas, cortadas a cuchillo. (x3 unidades)',
                    categoria: 'entrada',
                    icono: 'fas fa-pizza-slice',
                    imagen: './assets/images/menu/empanadas-santiagueñas.jpg',
                    meGusta: false,
                    likes: 45
                },
                {
                    id: 2,
                    nombre: 'Tabla de Quesos Regionales',
                    precio: 9800,
                    descripcion: 'Selección de quesos artesanales acompañados con frutos secos y mermeladas caseras.',
                    categoria: 'entrada',
                    icono: 'fas fa-cheese',
                    imagen: './assets/images/menu/tabla-quesos-regionales.jpg',
                    meGusta: false,
                    likes: 32
                },
                {
                    id: 3,
                    nombre: 'Provoleta a la Parrilla',
                    precio: 7200,
                    descripcion: 'Queso provolone gratinado con orégano y ají molido.',
                    categoria: 'entrada',
                    icono: 'fas fa-fire',
                    imagen: './assets/images/menu/provoleta-parrilla.jpg',
                    meGusta: false,
                    likes: 58
                },

                // SÁNDWICHES Y HAMBURGUESAS
                {
                    id: 4,
                    nombre: 'Lomito Simple',
                    precio: 12800,
                    descripcion: 'Bife de lomo, lechuga, tomate y mayonesa casera.',
                    categoria: 'sandwich',
                    icono: 'fas fa-bread-slice',
                    imagen: './assets/images/menu/lomito-simple.jpg',
                    meGusta: false,
                    likes: 89
                },
                {
                    id: 5,
                    nombre: 'Lomito Completo',
                    precio: 15200,
                    descripcion: 'Bife de lomo, jamón, queso, huevo, lechuga, tomate y salsas.',
                    categoria: 'sandwich',
                    icono: 'fas fa-bread-slice',
                    imagen: './assets/images/menu/lomito-completo.jpg',
                    meGusta: false,
                    likes: 112
                },
                {
                    id: 6,
                    nombre: 'Milanesa Simple',
                    precio: 11200,
                    descripcion: 'Milanesa de carne, pan casero, lechuga y tomate.',
                    categoria: 'sandwich',
                    icono: 'fas fa-drumstick-bite',
                    imagen: './assets/images/menu/milanesa-simple.jpg',
                    meGusta: false,
                    likes: 78
                },
                {
                    id: 7,
                    nombre: 'Milanesa Completa',
                    precio: 13600,
                    descripcion: 'Milanesa de carne, jamón, queso, huevo, lechuga, tomate.',
                    categoria: 'sandwich',
                    icono: 'fas fa-drumstick-bite',
                    imagen: './assets/images/menu/milanesa-completa.jpg',
                    meGusta: false,
                    likes: 95
                },
                {
                    id: 8,
                    nombre: 'Hamburguesa Simple',
                    precio: 8800,
                    descripcion: 'Carne 150g, lechuga, tomate, cebolla y salsas.',
                    categoria: 'sandwich',
                    icono: 'fas fa-hamburger',
                    imagen: './assets/images/menu/hamburguesa-simple.jpg',
                    meGusta: false,
                    likes: 120
                },
                {
                    id: 9,
                    nombre: 'Hamburguesa Completa',
                    precio: 11200,
                    descripcion: 'Carne 200g, queso cheddar, panceta, huevo, lechuga, tomate.',
                    categoria: 'sandwich',
                    icono: 'fas fa-hamburger',
                    imagen: './assets/images/menu/hamburguesa-completa.jpg',
                    meGusta: false,
                    likes: 145
                },

                // PIZZAS
                {
                    id: 10,
                    nombre: 'Pizza Muzzarella',
                    precio: 15200,
                    descripcion: 'Salsa de tomate, muzzarella y orégano. (8 porciones)',
                    categoria: 'pizza',
                    icono: 'fas fa-pizza-slice',
                    imagen: './assets/images/menu/pizza-muzzarella.jpg',
                    meGusta: false,
                    likes: 200
                },
                {
                    id: 11,
                    nombre: 'Pizza Napolitana',
                    precio: 16800,
                    descripcion: 'Salsa de tomate, muzzarella, tomate en rodajas y ajo. (8 porciones)',
                    categoria: 'pizza',
                    icono: 'fas fa-pizza-slice',
                    imagen: './assets/images/menu/pizza-napolitana.jpg',
                    meGusta: false,
                    likes: 165
                },
                {
                    id: 12,
                    nombre: 'Pizza Fugazzeta',
                    precio: 18000,
                    descripcion: 'Muzzarella, cebolla y aceitunas. (8 porciones)',
                    categoria: 'pizza',
                    icono: 'fas fa-pizza-slice',
                    imagen: './assets/images/menu/pizza-fugazzeta.jpg',
                    meGusta: false,
                    likes: 180
                },

                // PLATOS PRINCIPALES
                {
                    id: 13,
                    nombre: 'Asado Criollo',
                    precio: 20800,
                    descripcion: 'Cortes selectos de carne a la parrilla, acompañado con ensalada mixta y papas.',
                    categoria: 'principal',
                    icono: 'fas fa-drumstick-bite',
                    imagen: './assets/images/menu/asado-criollo.jpg',
                    meGusta: false,
                    likes: 125
                },
                {
                    id: 14,
                    nombre: 'Locro Santiagueño',
                    precio: 11200,
                    descripcion: 'Guiso tradicional con maíz, porotos, carne y verduras. Ideal para días fríos.',
                    categoria: 'principal',
                    icono: 'fas fa-bowl-food',
                    imagen: './assets/images/menu/locro-santiagueño.jpg',
                    meGusta: false,
                    likes: 67
                },
                {
                    id: 15,
                    nombre: 'Pollo al Disco',
                    precio: 12800,
                    descripcion: 'Pollo tierno cocido en disco de arado con papas, morrones y especias.',
                    categoria: 'principal',
                    icono: 'fas fa-utensils',
                    imagen: './assets/images/menu/pollo-al-disco.jpg',
                    meGusta: false,
                    likes: 89
                },

                // POSTRES
                {
                    id: 16,
                    nombre: 'Flan Casero',
                    precio: 4800,
                    descripcion: 'Flan cremoso con dulce de leche y crema chantilly.',
                    categoria: 'postre',
                    icono: 'fas fa-ice-cream',
                    imagen: './assets/images/menu/flan-casero.jpg',
                    meGusta: false,
                    likes: 78
                },
                {
                    id: 17,
                    nombre: 'Tiramisu',
                    precio: 6000,
                    descripcion: 'Clásico postre italiano con capas de bizcocho, café y mascarpone.',
                    categoria: 'postre',
                    icono: 'fas fa-cake-candles',
                    imagen: './assets/images/menu/tiramisu.jpg',
                    meGusta: false,
                    likes: 92
                },
                {
                    id: 18,
                    nombre: 'Chocotorta',
                    precio: 5600,
                    descripcion: 'Torta argentina de chocolinas y dulce de leche. ¡Un clásico!',
                    categoria: 'postre',
                    icono: 'fas fa-cookie',
                    imagen: './assets/images/menu/chocotorta.jpg',
                    meGusta: false,
                    likes: 110
                }
            ],

            categoriaActiva: 'todos',

            // === CARRITO DE COMPRAS ===
            carrito: [],

            // === DATOS DE ENVÍO ===
            envio: {
                nombre: '',
                telefono: '',
                direccion: '',
                referencia: '',
                metodoPago: '',
                comentarios: ''
            },

            pedidoEnviado: false,

            // === RESEÑAS ===
            resenas: [
                {
                    nombre: 'María González',
                    estrellas: 5,
                    comentario: '¡Excelente! Los lomitos son los mejores de la ciudad. El servicio de delivery fue rápido y la comida llegó caliente.',
                    fecha: '15/11/2024'
                },
                {
                    nombre: 'Carlos Rodríguez',
                    estrellas: 4,
                    comentario: 'Muy buena experiencia. La pizza fugazzeta estaba deliciosa, masa crocante y bien cocida. Solo tardaron un poco más de lo esperado.',
                    fecha: '10/11/2024'
                },
                {
                    nombre: 'Ana Martínez',
                    estrellas: 5,
                    comentario: 'Me encanta este restaurante! Siempre pido la milanesa completa y nunca decepciona. Totalmente recomendado.',
                    fecha: '05/11/2024'
                }
            ],

            nuevaResena: {
                nombre: '',
                estrellas: 5,
                comentario: ''
            },

            // === RESERVAS ===
            reserva: {
                nombre: '',
                email: '',
                telefono: '',
                fecha: '',
                hora: '',
                personas: 2,
                comentarios: ''
            },

            reservaEnviada: false,

            // === EQUIPO ===
            equipo: [
                {
                    id: 1,
                    nombre: 'Carlos Rodríguez',
                    cargo: 'Chef Ejecutivo',
                    icono: 'fas fa-user-chef',
                    descripcion: 'Con 20 años de experiencia en la cocina regional, Carlos es el alma culinaria de La Buena Mesa.'
                },
                {
                    id: 2,
                    nombre: 'María González',
                    cargo: 'Gerente General',
                    icono: 'fas fa-user-tie',
                    descripcion: 'María se encarga de que cada detalle funcione perfectamente para tu mejor experiencia.'
                },
                {
                    id: 3,
                    nombre: 'Javier López',
                    cargo: 'Sommelier',
                    icono: 'fas fa-wine-bottle',
                    descripcion: 'Experto en vinos regionales y maridajes, Javier te ayudará a elegir el vino perfecto.'
                }
            ]
        }
    },

    computed: {
        platosFiltrados() {
            if (this.categoriaActiva === 'todos') {
                return this.platosMenu;
            }
            return this.platosMenu.filter(plato => plato.categoria === this.categoriaActiva);
        },

        // Calcular total del carrito
        totalCarrito() {
            return this.carrito.reduce((total, item) => {
                return total + (item.precio * item.cantidad);
            }, 0);
        }
    },

    methods: {
        
        mostrarVista(vista) {
            this.vista_inicio = false;
            this.vista_menu = false;
            this.vista_pedidos = false;
            this.vista_reservas = false;
            this.vista_resenas = false;
            this.vista_nosotros = false;

            switch(vista) {
                case 'inicio':
                    this.vista_inicio = true;
                    break;
                case 'menu':
                    this.vista_menu = true;
                    break;
                case 'pedidos':
                    this.vista_pedidos = true;
                    break;
                case 'reservas':
                    this.vista_reservas = true;
                    break;
                case 'resenas':
                    this.vista_resenas = true;
                    break;
                case 'nosotros':
                    this.vista_nosotros = true;
                    break;
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });
        },

        filtrarCategoria(categoria) {
            this.categoriaActiva = categoria;
        },

        toggleLike(platoId) {
            const plato = this.platosMenu.find(p => p.id === platoId);
            if (plato) {
                if (plato.meGusta) {
                    plato.meGusta = false;
                    plato.likes--;
                } else {
                    plato.meGusta = true;
                    plato.likes++;
                }
            }
        },

        // ========================================
        // MÉTODOS DEL CARRITO
        // ========================================
        
        agregarAlCarrito(plato) {
            const itemExistente = this.carrito.find(item => item.id === plato.id);
            
            if (itemExistente) {
                itemExistente.cantidad++;
            } else {
                this.carrito.push({
                    ...plato,
                    cantidad: 1
                });
            }

            alert(`✅ ${plato.nombre} agregado al carrito`);
        },

        cambiarCantidad(index, cambio) {
            this.carrito[index].cantidad += cambio;
            
            if (this.carrito[index].cantidad <= 0) {
                this.eliminarDelCarrito(index);
            }
        },

        eliminarDelCarrito(index) {
            this.carrito.splice(index, 1);
        },

        vaciarCarrito() {
            if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
                this.carrito = [];
            }
        },

        enviarPedido() {
            if (this.carrito.length === 0) {
                alert('Tu carrito está vacío');
                return;
            }

            if (!this.envio.nombre || !this.envio.telefono || !this.envio.direccion || !this.envio.metodoPago) {
                alert('Por favor completa todos los campos obligatorios');
                return;
            }

            console.log('Pedido enviado:', {
                items: this.carrito,
                total: this.totalCarrito,
                envio: this.envio
            });

            this.pedidoEnviado = true;

            setTimeout(() => {
                this.pedidoEnviado = false;
                this.vaciarCarrito();
                this.limpiarFormularioEnvio();
            }, 5000);
        },

        limpiarFormularioEnvio() {
            this.envio = {
                nombre: '',
                telefono: '',
                direccion: '',
                referencia: '',
                metodoPago: '',
                comentarios: ''
            };
        },

        // ========================================
        // MÉTODOS DE RESEÑAS
        // ========================================
        
        agregarResena() {
            if (!this.nuevaResena.nombre || !this.nuevaResena.comentario) {
                alert('Por favor completa todos los campos');
                return;
            }

            const fecha = new Date();
            const fechaFormateada = `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`;

            this.resenas.unshift({
                nombre: this.nuevaResena.nombre,
                estrellas: this.nuevaResena.estrellas,
                comentario: this.nuevaResena.comentario,
                fecha: fechaFormateada
            });

            this.nuevaResena = {
                nombre: '',
                estrellas: 5,
                comentario: ''
            };

            alert('¡Gracias por tu reseña! 🌟');
        },

        // ========================================
        // MÉTODOS DE RESERVAS
        // ========================================
        
        enviarReserva() {
            if (!this.reserva.nombre || !this.reserva.email || !this.reserva.fecha || !this.reserva.hora) {
                alert('Por favor completa todos los campos obligatorios');
                return;
            }

            if (this.reserva.nombre.length < 3) {
                alert('El nombre debe tener al menos 3 caracteres');
                return;
            }

            console.log('Reserva enviada:', this.reserva);
            this.reservaEnviada = true;

            setTimeout(() => {
                this.reservaEnviada = false;
                this.limpiarFormulario();
            }, 5000);
        },

        limpiarFormulario() {
            this.reserva = {
                nombre: '',
                email: '',
                telefono: '',
                fecha: '',
                hora: '',
                personas: 2,
                comentarios: ''
            };
        }
    },

    mounted() {
        console.log('🍽️ La Buena Mesa - Aplicación Vue cargada correctamente');
        console.log('📸 Imágenes locales cargadas desde assets/images/menu/');
    }
});

app.mount('#app');