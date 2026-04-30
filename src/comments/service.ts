import { eq } from 'drizzle-orm';
import { db } from '../db.js';
import { commentsTable } from '../schema.js';


export const getCommentsByPostId = async (postId: number) => {
    return await db
        .select()
        .from(commentsTable)
        .where(eq(commentsTable.postId, postId));
};

export const createComment = async (data: {
    content: string;
    postId: number;
}) => {
    return await db.insert(commentsTable).values(data).returning();
};