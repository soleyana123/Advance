import { eq } from 'drizzle-orm';
import { db } from '../db.js';
import { postsTable, usersTable } from '../schema.js';

export const getPosts = async () => {
    return await db
        .select()
        .from(postsTable)
        .leftJoin(usersTable, eq(postsTable.userId, usersTable.id));
};

export const getPostById = async (id: number) => {
    return await db
        .select()
        .from(postsTable)
        .where(eq(postsTable.id, id));
};

export const getPostsByUserId = async (userId: number) => {
    return await db
        .select()
        .from(postsTable)
        .where(eq(postsTable.userId, userId));
};

export const createPost = async (data: {
    title: string;
    content: string;
    userId: number;
}) => {
    return await db.insert(postsTable).values(data).returning();
};