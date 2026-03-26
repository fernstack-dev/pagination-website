import { getAllTasks } from '@/db/queries';
import { addTask, removeTask, toggleTask } from './actions';
import { Trash2, Square, CheckSquare } from 'lucide-react';

export default async function HomePage() {
  const tasks = await getAllTasks();

  return (
    <div className="min-h-screen bg-black text-gray-200">
      <div className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-3xl font-light font-semibold tracking-tight mb-8 text-white border-b-4 border-gray-800 pb-2 inline-block">
          список задач
        </h1>

        <form action={addTask} className="mb-8 flex gap-2">
          <input
            type="text"
            name="title"
            placeholder="добавить новую задачу..."
            className="flex-1 bg-transparent border font-medium border-gray-800 border-3 px-4 py-2 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-gray-700 transition-colors"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 aspect-square bg-gray-800 text-white text-3xl hover:bg-gray-700 hover:cursor-pointer active:scale-95 transition-all"
          >
            +
          </button>
        </form>

        {/* Task list */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center font-medium">нет задач, добавь хоть одну</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="group flex items-center gap-3 p-2 hover:bg-gray-950 transition-all hover:py-3"
              >
                {/* Checkbox form */}
                <form action={toggleTask} className="inline-flex items-center">
                  <input type="hidden" name="id" value={task.id} />
                  <input
                    type="hidden"
                    name="completed"
                    value={(!task.completed).toString()}
                  />
                  <button
                    type="submit"
                    className={`w-5 h-5 cursor-pointer text-gray-700 flex items-center justify-center transition-colors ${
                      task.completed ? 'text-gray-600' : 'hover:text-gray-600'
                    }`}
                    aria-label={task.completed ? 'a' : 'b'}
                  >
                    {task.completed ? (
                      <CheckSquare size={32} className="text-gray-600" />
                    ) : (
                      <Square size={32} />
                    )}
                  </button>
                </form>

                <span
                  className={`flex-1 text-lg transition-all ${
                    task.completed
                      ? 'line-through text-gray-600'
                      : 'text-gray-200'
                  }`}
                >
                  {task.title}
                </span>

                <form action={removeTask}>
                  <input type="hidden" name="id" value={task.id} />
                  <button
                    type="submit"
                    className="text-gray-600 cursor-pointer hover:text-red-400 active:scale-90 hover:scale-110 transition-all p-1"
                    aria-label="Delete task"
                  >
                    <Trash2 size={16} />
                  </button>
                </form>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}