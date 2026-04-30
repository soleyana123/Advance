import { Hono } from 'hono';
import { getUsers, getUserById, createUser } from './service.js';

const users = new Hono();


users.get('/', async (c) => {
    const allUsers = await getUsers();
    return c.json(allUsers);
});


users.get('/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const user = await getUserById(id);

    if (user.length === 0) {
        return c.json({ message: 'User not found' }, 404);
    }

    return c.json(user[0]);
});


users.post('/', async (c) => {
    const body = await c.req.json();
    const newUser = await createUser(body);
    return c.json(newUser[0], 201);
});

export default users;