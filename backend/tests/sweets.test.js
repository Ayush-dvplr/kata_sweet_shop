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

describe('Sweets Endpoints', () => {
    let adminToken, userToken;

    beforeEach(async () => {
        const admin = await User.create({ name: 'Admin', email: 'admin@test.com', password: 'pass', role: 'admin' });
        const user = await User.create({ name: 'User', email: 'user@test.com', password: 'pass', role: 'user' });
        adminToken = generateToken(admin);
        userToken = generateToken(user);
    });

    describe('POST /api/sweets', () => {
        it('should create a sweet if admin', async () => {
            const res = await request(app)
                .post('/api/sweets')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({
                    name: 'Chocolate Cake',
                    price: 10,
                    stock: 5,
                    category: 'cakes'
                });
            expect(res.statusCode).toBe(201);
            expect(res.body.name).toBe('Chocolate Cake');
        });

        it('should return 401/403 if not admin', async () => {
             // The spec says 401 Unauthorized usually, or 403 Forbidden. isValidAdmin returns 401.
            const res = await request(app)
                .post('/api/sweets')
                .set('Authorization', `Bearer ${userToken}`)
                .send({ name: 'Hack' });
            expect(res.statusCode).toBe(401); 
        });
    });

    describe('GET /api/sweets', () => {
        beforeEach(async () => {
            await Sweet.create({ name: 'Sweet 1', price: 5, stock: 10 });
            await Sweet.create({ name: 'Sweet 2', price: 10, stock: 5 });
        });

        it('should return all sweets for authenticated user', async () => {
            const res = await request(app)
                .get('/api/sweets')
                .set('Authorization', `Bearer ${userToken}`);
            expect(res.statusCode).toBe(200);
            expect(res.body.length).toBe(2);
        });

        it('should fail if not authenticated', async () => {
            const res = await request(app).get('/api/sweets');
            expect(res.statusCode).toBe(401);
        });
    });

    describe('PUT /api/sweets/:id', () => {
        it('should update sweet if admin', async () => {
            const sweet = await Sweet.create({ name: 'Old Name', price: 10, stock: 1 });
            const res = await request(app)
                .put(`/api/sweets/${sweet._id}`)
                .set('Authorization', `Bearer ${adminToken}`)
                .send({ name: 'New Name' });
            expect(res.statusCode).toBe(200);
            expect(res.body.name).toBe('New Name');
        });
    });

    describe('DELETE /api/sweets/:id', () => {
        it('should delete sweet if admin', async () => {
            const sweet = await Sweet.create({ name: 'To Delete', price: 10, stock: 1 });
            const res = await request(app)
                .delete(`/api/sweets/${sweet._id}`)
                .set('Authorization', `Bearer ${adminToken}`);
            expect(res.statusCode).toBe(200);
            const found = await Sweet.findById(sweet._id);
            expect(found).toBeNull();
        });
    });
});
