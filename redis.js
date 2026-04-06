import { createClient } from 'redis';
import 'dotenv/config'; 

const client = createClient({
    username: process.env.user,
    password: process.env.password,
    socket: {
        host: process.env.host,
        port: process.env.port
    }
});       



client.on('error', (err) => console.log('Redis Client Error', err));

await client.connect(); // Top-level await works in ESM

console.log('Redis connected!');

export default client;