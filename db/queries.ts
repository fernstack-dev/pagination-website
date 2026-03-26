import { db } from './index';
import { tasks } from './schema';
import { eq } from 'drizzle-orm';

export async function getAllTasks() {
  return await db.select().from(tasks).orderBy(tasks.createdAt);
}

export async function createTask(title: string) {
  return await db.insert(tasks).values({ title }).returning();
}

export async function deleteTask(id: number) {
  return await db.delete(tasks).where(eq(tasks.id, id)).returning();
}

export async function toggleTaskCompletion(id: number, completed: boolean) {
  return await db.update(tasks).set({ completed }).where(eq(tasks.id, id)).returning();
}