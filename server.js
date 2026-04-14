const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));

// Base de datos simulada
let dbProducts = [
    { id: 101, nombre: 'Disco Duro SSD 1TB NVMe', categoria: 'Hardware', precio: 85.50, stock: 12 },
    { id: 102, nombre: 'Licencia Windows 11 Pro', categoria: 'Software', precio: 120.00, stock: 30 },
    { id: 103, nombre: 'Mantenimiento Preventivo', categoria: 'Servicio', precio: 45.00, stock: 99 }
];

// Middleware para pasar la ruta actual a todas las vistas (para el menú activo)
app.use((req, res, next) => {
    res.locals.currentPath = req.path;
    next();
});

// --- RUTAS PÚBLICAS ---
app.get('/', (req, res) => res.render('index', { title: 'Inicio | TechSupport' }));
app.get('/guides', (req, res) => res.render('guides', { title: 'Guías | TechSupport' }));
app.get('/faq', (req, res) => res.render('faq', { title: 'FAQ | TechSupport' }));
app.get('/contact', (req, res) => res.render('contact', { title: 'Contacto | TechSupport', success: false }));

app.post('/contact', (req, res) => {
    // Aquí iría la lógica de envío de correos (ej. Nodemailer)
    res.render('contact', { title: 'Contacto | TechSupport', success: true });
});

// --- RUTAS DE GESTIÓN (CRUD) ---
app.get('/products', (req, res) => {
    res.render('products', { title: 'Inventario | TechSupport', productos: dbProducts });
});

app.post('/products/add', (req, res) => {
    const { nombre, categoria, precio, stock } = req.body;
    if (nombre && categoria && precio && stock) {
        dbProducts.push({
            id: Date.now().toString().slice(-4), // ID corto generado
            nombre: nombre.trim(),
            categoria,
            precio: parseFloat(precio),
            stock: parseInt(stock)
        });
    }
    res.redirect('/products');
});

app.post('/products/delete/:id', (req, res) => {
    const id = parseInt(req.params.id);
    dbProducts = dbProducts.filter(p => p.id !== id);
    res.redirect('/products');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor activo en http://localhost:${PORT}`));