const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON and serve static files
app.use(express.json());
app.use(express.static('public'));

// Sample motorcycle data
let motorcycles = [
    {
        id: 1,
        brand: "Harley-Davidson",
        model: "Iron 883",
        year: 2022,
        price: 11999,
        engine: "883cc",
        mileage: 1200,
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 2,
        brand: "Yamaha",
        model: "MT-07",
        year: 2023,
        price: 7999,
        engine: "689cc",
        mileage: 800,
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 3,
        brand: "Kawasaki",
        model: "Ninja 400",
        year: 2023,
        price: 5499,
        engine: "399cc",
        mileage: 500,
        image: "https://via.placeholder.com/300x200"
    },
    {
        id: 4,
        brand: "Ducati",
        model: "Monster",
        year: 2022,
        price: 12999,
        engine: "937cc",
        mileage: 300,
        image: "https://via.placeholder.com/300x200"
    }
];

// Routes

// Home page - list all motorcycles
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Motorcycle Selling Website</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: Arial, sans-serif; background: #f4f4f4; }
                .header { background: #333; color: white; padding: 1rem; text-align: center; }
                .container { max-width: 1200px; margin: 2rem auto; padding: 0 1rem; }
                .motorcycles { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
                .motorcycle-card { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 5px rgba(0,0,0,0.1); }
                .motorcycle-card img { width: 100%; height: 200px; object-fit: cover; }
                .motorcycle-info { padding: 1rem; }
                .motorcycle-info h3 { margin-bottom: 0.5rem; color: #333; }
                .price { font-size: 1.5rem; color: #e44d26; font-weight: bold; margin: 0.5rem 0; }
                .details { color: #666; margin: 0.5rem 0; }
                .btn { display: inline-block; background: #333; color: white; padding: 0.5rem 1rem; text-decoration: none; border-radius: 4px; margin-top: 0.5rem; }
                .btn:hover { background: #e44d26; }
                .add-form { background: white; padding: 2rem; border-radius: 8px; margin-bottom: 2rem; }
                .add-form input, .add-form button { padding: 0.5rem; margin: 0.5rem 0; width: 100%; }
                .add-form button { background: #333; color: white; border: none; cursor: pointer; }
                .add-form button:hover { background: #e44d26; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>🏍️ Motorcycle Marketplace</h1>
                <p>Find your dream motorcycle</p>
            </div>
            <div class="container">
                <div class="add-form">
                    <h3>Add New Motorcycle</h3>
                    <form id="addMotorcycleForm">
                        <input type="text" id="brand" placeholder="Brand" required>
                        <input type="text" id="model" placeholder="Model" required>
                        <input type="number" id="year" placeholder="Year" required>
                        <input type="number" id="price" placeholder="Price" required>
                        <input type="text" id="engine" placeholder="Engine Size" required>
                        <input type="number" id="mileage" placeholder="Mileage" required>
                        <button type="submit">Add Motorcycle</button>
                    </form>
                </div>
                <div class="motorcycles" id="motorcyclesList">
                    ${motorcycles.map(bike => `
                        <div class="motorcycle-card">
                            <img src="${bike.image}" alt="${bike.brand} ${bike.model}">
                            <div class="motorcycle-info">
                                <h3>${bike.brand} ${bike.model}</h3>
                                <div class="price">$${bike.price.toLocaleString()}</div>
                                <div class="details">Year: ${bike.year} | Engine: ${bike.engine}</div>
                                <div class="details">Mileage: ${bike.mileage} miles</div>
                                <button class="btn" onclick="contactSeller(${bike.id})">Contact Seller</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            <script>
                // Contact seller function
                function contactSeller(id) {
                    alert('Seller contact: seller@example.com\\nPhone: (555) 123-4567\\nReference ID: ' + id);
                }

                // Add motorcycle form submission
                document.getElementById('addMotorcycleForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    
                    const newBike = {
                        brand: document.getElementById('brand').value,
                        model: document.getElementById('model').value,
                        year: parseInt(document.getElementById('year').value),
                        price: parseInt(document.getElementById('price').value),
                        engine: document.getElementById('engine').value,
                        mileage: parseInt(document.getElementById('mileage').value),
                        image: "https://via.placeholder.com/300x200"
                    };
                    
                    const response = await fetch('/api/motorcycles', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(newBike)
                    });
                    
                    if (response.ok) {
                        location.reload();
                    } else {
                        alert('Error adding motorcycle');
                    }
                });
            </script>
        </body>
        </html>
    `);
});

// API Routes

// Get all motorcycles
app.get('/api/motorcycles', (req, res) => {
    res.json(motorcycles);
});

// Get motorcycle by ID
app.get('/api/motorcycles/:id', (req, res) => {
    const bike = motorcycles.find(b => b.id === parseInt(req.params.id));
    if (bike) {
        res.json(bike);
    } else {
        res.status(404).json({ message: 'Motorcycle not found' });
    }
});

// Add new motorcycle
app.post('/api/motorcycles', (req, res) => {
    const newBike = {
        id: motorcycles.length + 1,
        ...req.body
    };
    motorcycles.push(newBike);
    res.status(201).json(newBike);
});

// Delete motorcycle
app.delete('/api/motorcycles/:id', (req, res) => {
    const id = parseInt(req.params.id);
    motorcycles = motorcycles.filter(b => b.id !== id);
    res.json({ message: 'Motorcycle deleted successfully' });
});

// Search motorcycles by brand or model
app.get('/api/search', (req, res) => {
    const query = req.query.q?.toLowerCase();
    if (!query) {
        return res.json(motorcycles);
    }
    
    const results = motorcycles.filter(bike => 
        bike.brand.toLowerCase().includes(query) || 
        bike.model.toLowerCase().includes(query)
    );
    res.json(results);
});

// Start server
app.listen(PORT, () => {
    console.log(`🏍️ Motorcycle selling website running at http://localhost:${PORT}`);
    console.log(`📋 API endpoints available at http://localhost:${PORT}/api/motorcycles`);
});
