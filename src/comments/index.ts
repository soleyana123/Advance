import { Hono } from 'hono';
import { getCommentsByPostId, createComment } from './service.js';

const comments = new Hono();

comments.get('/post/:postId', async (c) => {
    const postId = Number(c.req.param('postId'));
    const postComments = await getCommentsByPostId(postId);
    return c.json(postComments);
});

comments.post('/', async (c) => {
    const body = await c.req.json();
    const newComment = await createComment(body);
    return c.json(newComment[0], 201);
});

export default comments;