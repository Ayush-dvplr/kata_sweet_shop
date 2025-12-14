const request = require('supertest');
const { app } = require('../app');
const { connectDB, closeDB, clearDB } = require('./setup');
const { isAuthenticated } = require('../middlewares/isValidAdmin');
const jwt = require('jsonwebtoken');
const User = require('../models/users.model');

// Mock the upload middleware to avoid actual Cloudinary calls in tests
jest.mock('../middlewares/upload.middleware', () => {
    return {
        single: () => (req, res, next) => {
            req.file = {
                path: 'https://res.cloudinary.com/demo/image/upload/v1/sample.jpg',
                filename: 'sample'
            };
            next();
        }
    };
});

// Mock isAuthenticated to bypass auth logic (or use real token as before)
// Using real token is better for integration testing.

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

describe('Image Upload Endpoint', () => {
    let token;
    beforeEach(async () => {
        const user = await User.create({ name: 'User', email: 'user@test.com', password: 'pass', role: 'user' });
        token = generateToken(user);
    });

    it('should upload an image and return the url', async () => {
        const res = await request(app)
            .post('/api/upload')
            .set('Authorization', `Bearer ${token}`)
            .attach('image', Buffer.from('fake image content'), 'test.jpg'); // Attachment is needed to match route, but mocked middleware handles req.file

        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveProperty('url');
        expect(res.body.url).toContain('cloudinary.com');
    });

    it('should fail if no token provided', async () => {
        const res = await request(app).post('/api/upload');
        expect(res.statusCode).toBe(401);
    });
});
