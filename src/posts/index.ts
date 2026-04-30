import { Hono } from 'hono';
import { getPosts, getPostById, getPostsByUserId, createPost } from './service.js';

const posts = new Hono();


posts.get('/', async (c) => {
    const allPosts = await getPosts();
    return c.json(allPosts);
});


posts.get('/user/:userId', async (c) => {
    const userId = Number(c.req.param('userId'));
    const userPosts = await getPostsByUserId(userId);
    return c.json(userPosts);
});



posts.get('/:id', async (c) => {
    const id = Number(c.req.param('id'));
    const post = await getPostById(id);

    if (post.length === 0) {
        return c.json({ message: 'Post not found' }, 404);
    }

    return c.json(post[0]);
});


posts.post('/', async (c) => {
    const body = await c.req.json();
    const newPost = await createPost(body);
    return c.json(newPost[0], 201);
});

export default posts;