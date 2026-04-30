import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import users from './users/index.js';
import posts from './posts/index.js';
import comments from './comments/index.js'; 

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono!')
})


app.route('/users', users);
app.route('/posts', posts);
app.route('/comments', comments);

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
