'use server';

import { revalidatePath } from 'next/cache';
import { createTask, deleteTask, toggleTaskCompletion } from '@/db/queries';

export async function addTask(formData: FormData) {
  const title = formData.get('title')?.toString();
  if (!title?.trim()) {
    throw new Error('Название задачи не может быть пустым');
  }
  await createTask(title);
  revalidatePath('/');
}

export async function removeTask(formData: FormData) {
  const id = Number(formData.get('id'));
  if (isNaN(id)) {
    throw new Error('Некорректный идентификатор');
  }
  await deleteTask(id);
  revalidatePath('/');
}

export async function toggleTask(formData: FormData) {
  const id = Number(formData.get('id'));
  const completed = formData.get('completed') === 'true';
  if (isNaN(id)) {
    throw new Error('Некорректный идентификатор');
  }
  await toggleTaskCompletion(id, completed);
  revalidatePath('/');
}