import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const usersTable = sqliteTable("users_table", {
    id: int("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull(),
    age: int("age").notNull(),
    phone: text("phone"),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
});

export const postsTable = sqliteTable("posts_table", {
    id: int("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    content: text("content").notNull(),
    userId: int("user_id")
        .notNull()
        .references(() => usersTable.id),
});

export const commentsTable = sqliteTable("comments_table", {
    id: int("id").primaryKey({ autoIncrement: true }),
    content: text("content").notNull(),
    postId: int("post_id")
        .notNull()
        .references(() => postsTable.id),
});