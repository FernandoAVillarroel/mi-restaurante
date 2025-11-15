// ========================================
// COMPONENTES.JS - VERSIÓN COMPLETA Y CORREGIDA
// ========================================

const { createApp } = Vue;

// Creamos la instancia de la aplicación
const app = createApp({});

// ==========================================
// COMPONENTE 1: MI-HEADER (con click para volver a inicio)
// ==========================================
app.component('mi-header', {
    template: `
        <header class="bg-gradient-to-r from-amber-700 to-orange-600 text-white py-8 shadow-2xl cursor-pointer hover:opacity-90 transition"
                @click="$emit('ir-inicio')">
            <div class="container mx-auto px-4 text-center">
                <div class="flex items-center justify-center mb-4">
                    <i class="fas fa-utensils text-5xl mr-4"></i>
                    <h1 class="text-5xl font-bold">La Buena Mesa</h1>
                </div>
                <p class="text-xl italic">Restaurante & Cafetería - Desde 1995</p>
                <div class="mt-4 flex flex-col md:flex-row justify-center md:space-x-6 space-y-2 md:space-y-0 text-sm">
                    <span><i class="fas fa-phone mr-2"></i>(385) 555-1234</span>
                    <span><i class="fas fa-map-marker-alt mr-2"></i>Av. Libertad 1234</span>
                    <span><i class="fas fa-clock mr-2"></i>Lun a Sáb: 7:00-14:00 / 17:30-1:30</span>
                </div>
            </div>
        </header>
    `
});

// ==========================================
// COMPONENTE 2: MI-FOOTER (Pie de página)
// ==========================================
app.component('mi-footer', {
    template: `
        <footer class="bg-gray-800 text-white py-12 mt-16">
            <div class="container mx-auto px-4">
                <div class="grid md:grid-cols-3 gap-8">
                    
                    <!-- Columna 1: Contacto -->
                    <div>
                        <h4 class="text-xl font-bold mb-4 text-amber-400">
                            <i class="fas fa-utensils mr-2"></i>La Buena Mesa
                        </h4>
                        <p class="text-gray-300 mb-2">
                            <i class="fas fa-map-marker-alt mr-2 text-amber-400"></i>
                            Av. Libertad 1234, Santiago del Estero
                        </p>
                        <p class="text-gray-300 mb-2">
                            <i class="fas fa-phone mr-2 text-amber-400"></i>
                            (385) 555-1234
                        </p>
                        <p class="text-gray-300">
                            <i class="fas fa-envelope mr-2 text-amber-400"></i>
                            info@labuenamesa.com
                        </p>
                    </div>

                    <!-- Columna 2: Horarios ACTUALIZADOS -->
                    <div>
                        <h4 class="text-xl font-bold mb-4 text-amber-400">
                            <i class="fas fa-clock mr-2"></i>Horarios
                        </h4>
                        <p class="text-gray-300 mb-2">
                            <strong>Lunes a Sábados:</strong><br>
                            7:00 - 14:00<br>
                            17:30 - 1:30
                        </p>
                        <p class="text-gray-300">
                            <strong>Domingos:</strong><br>
                            17:30 - 1:30
                        </p>
                    </div>

                    <!-- Columna 3: Redes Sociales -->
                    <div>
                        <h4 class="text-xl font-bold mb-4 text-amber-400">
                            <i class="fas fa-share-alt mr-2"></i>Síguenos
                        </h4>
                        <div class="flex space-x-4 text-2xl">
                            <a href="#" class="text-gray-300 hover:text-amber-400 transition">
                                <i class="fab fa-facebook"></i>
                            </a>
                            <a href="#" class="text-gray-300 hover:text-amber-400 transition">
                                <i class="fab fa-instagram"></i>
                            </a>
                            <a href="#" class="text-gray-300 hover:text-amber-400 transition">
                                <i class="fab fa-twitter"></i>
                            </a>
                            <a href="#" class="text-gray-300 hover:text-amber-400 transition">
                                <i class="fab fa-whatsapp"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <div class="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
                    <p>&copy; 2025 La Buena Mesa. Todos los derechos reservados.</p>
                    <p class="text-sm mt-2">
                        Desarrollado con <i class="fas fa-heart text-red-500"></i> 
                        usando Vue.js 3 y Tailwind CSS
                    </p>
                </div>
            </div>
        </footer>
    `
});

// ==========================================
// COMPONENTE 3: TARJETA-PLATO (con props)
// ==========================================
app.component('tarjeta-plato', {
    props: {
        nombre: {
            type: String,
            required: true
        },
        precio: {
            type: Number,
            required: true
        },
        descripcion: {
            type: String,
            default: 'Delicioso plato de nuestra cocina'
        },
        icono: {
            type: String,
            default: 'fas fa-utensils'
        },
        categoria: {
            type: String,
            default: 'Principal'
        },
        imagen: {
            type: String,
            default: ''
        }
    },
    template: `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:-translate-y-2">
            
            <!-- Imagen del plato - VERSIÓN MEJORADA -->
            <div class="h-48 bg-cover bg-center relative" :style="{ backgroundImage: imagen ? 'url(' + imagen + ')' : 'none' }">
                <div v-if="!imagen" class="h-48 bg-gradient-to-br from-amber-200 to-orange-300 flex items-center justify-center">
                    <i :class="icono" class="text-6xl text-white"></i>
                </div>
                <div v-else class="h-full bg-black bg-opacity-30 flex items-center justify-center">
                    <i :class="icono" class="text-4xl text-white"></i>
                </div>
            </div>

            <!-- Contenido -->
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-xl font-bold text-gray-800">{{ nombre }}</h3>
                    <span class="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-semibold">
                        ${{ precio }}
                    </span>
                </div>

                <p class="text-gray-600 mb-4">{{ descripcion }}</p>

                <span class="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                    {{ categoria }}
                </span>

                <!-- Botones de acción -->
                <div class="space-y-2">
                    <button 
                        @click="$emit('me-gusta')"
                        class="w-full py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition duration-300 flex items-center justify-center">
                        <i class="fas fa-heart mr-2"></i>Me Gusta
                    </button>
                    <button 
                        @click="$emit('agregar-carrito')"
                        class="w-full py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition duration-300 flex items-center justify-center">
                        <i class="fas fa-cart-plus mr-2"></i>Agregar al Pedido
                    </button>
                </div>
            </div>
        </div>
    `
});

// ==========================================
// COMPONENTE 4: ESTADISTICA-CONTADOR
// ==========================================
app.component('estadistica-contador', {
    props: {
        icono: String,
        numero: Number,
        titulo: String,
        color: {
            type: String,
            default: 'amber'
        }
    },
    template: `
        <div class="bg-white rounded-lg shadow-lg p-6 text-center transform hover:scale-105 transition duration-300">
            <i :class="[icono, 'text-5xl mb-4 text-amber-600']"></i>
            <div class="text-4xl font-bold text-gray-800 mb-2">{{ numero }}</div>
            <div class="text-gray-600 font-semibold">{{ titulo }}</div>
        </div>
    `
});

// ==========================================
// COMPONENTE 5: NOTIFICACION-TOAST (NUEVO)
// ==========================================
app.component('notificacion-toast', {
    props: {
        mensaje: String,
        tipo: {
            type: String,
            default: 'exito'
        },
        mostrar: Boolean
    },
    template: `
        <div v-if="mostrar" 
             :class="['fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition transform duration-300 animate-bounce',
                     tipo === 'exito' ? 'bg-green-500 text-white' : 
                     tipo === 'error' ? 'bg-red-500 text-white' : 
                     tipo === 'info' ? 'bg-blue-500 text-white' : 'bg-amber-500 text-white']">
            <div class="flex items-center">
                <i :class="tipo === 'exito' ? 'fas fa-check-circle' : 
                          tipo === 'error' ? 'fas fa-exclamation-triangle' : 
                          tipo === 'info' ? 'fas fa-info-circle' : 'fas fa-bell'"
                   class="mr-2"></i>
                {{ mensaje }}
            </div>
        </div>
    `
});

// ==========================================
// MONTAR LA APLICACIÓN
// ==========================================
app.mount('#app');