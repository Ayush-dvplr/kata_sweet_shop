const request = require('supertest');
const { app } = require('../app');
const { connectDB, closeDB, clearDB } = require('./setup');
const User = require('../models/users.model');
const Sweet = require('../models/sweets.model');
const jwt = require('jsonwebtoken');

beforeAll(async () => await connectDB());
afterEach(async () => await clearDB());
afterAll(async () => await closeDB());

const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET || "fallback_secret",
        { expiresIn: "1d" }
    );
};

describe('Inventory Endpoints', () => {
    let adminToken, userToken, sweetId;

    beforeEach(async () => {
        const admin = await User.create({ name: 'Admin', email: 'admin@test.com', password: 'pass', role: 'admin' });
        const user = await User.create({ name: 'User', email: 'user@test.com', password: 'pass', role: 'user' });
        adminToken = generateToken(admin);
        userToken = generateToken(user);

        const sweet = await Sweet.create({ name: 'Lollipop', price: 1, stock: 5 });
        sweetId = sweet._id;
    });

    describe('POST /api/sweets/:id/purchase', () => {
        it('should purchase a sweet and decrease stock', async () => {
            const res = await request(app)
                .post(`/api/sweets/${sweetId}/purchase`)
                .set('Authorization', `Bearer ${userToken}`);
            
            expect(res.statusCode).toBe(200);
            expect(res.body.stock).toBe(4);

            const updatedSweet = await Sweet.findById(sweetId);
            expect(updatedSweet.stock).toBe(4);
        });

        it('should fail if out of stock', async () => {
            await Sweet.findByIdAndUpdate(sweetId, { stock: 0 });
            
            const res = await request(app)
                .post(`/api/sweets/${sweetId}/purchase`)
                .set('Authorization', `Bearer ${userToken}`);
            
            expect(res.statusCode).toBe(400);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('POST /api/sweets/:id/restock', () => {
        it('should restock sweet if admin', async () => {
            const res = await request(app)
                .post(`/api/sweets/${sweetId}/restock`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({ quantity: 10 });
            
            expect(res.statusCode).toBe(200);
            expect(res.body.stock).toBe(15); 
        });

        it('should fail if not admin', async () => {
            const res = await request(app)
                .post(`/api/sweets/${sweetId}/restock`)
                .set('Authorization', `Bearer ${userToken}`)
                .send({ quantity: 10 });
            
            expect(res.statusCode).toBe(401);
        });
    });
});
