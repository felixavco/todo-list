import { ListTodo } from 'lucide-react';
import { cn } from './utils';

export default function App() {
  return (
    <div
      className={cn(
        'w-full max-w-4xl mx-auto px-4 pt-8 mt-8',
        'bg-white shadow-md rounded-md',
        'h-[calc(100vh-4rem)]',
      )}
    >
      <div className="flex justify-center items-center gap-2">
        <ListTodo strokeWidth={3} size={28} className="text-blue-600" />
        <h1 className="text-2xl text-gray-700 font-semibold">My ToDo</h1>
      </div>
    </div>
  );
}
