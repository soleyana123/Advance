import { eq } from 'drizzle-orm';
import { db } from '../db.js';
import { usersTable } from '../schema.js';

export const getUsers = async () => {
    return await db.select().from(usersTable);
};

export const getUserById = async (id: number) => {
    return await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, id));
};

export const createUser = async (data: {
    name: string;
    age: number;
    phone?: string;
    email: string;
    password: string;
}) => {
    return await db.insert(usersTable).values(data).returning();
};