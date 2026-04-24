import * as jwt from 'jsonwebtoken';

const JWT_SECRET = 'your-secret-key';

// Generate a token for user with id=1
const token = jwt.sign({ sub: 1 }, JWT_SECRET, { expiresIn: '24h' });

console.log('Your test JWT token:');
console.log(token);
console.log('\nVerify at: https://jwt.io');