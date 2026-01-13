import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import TaskCard from './TaskCard';

const TaskColumn = ({ id, title, tasks, color, onTaskUpdate }) => {
  const { setNodeRef } = useDroppable({
    id,
  });

  return (
    <div className="flex-1 min-w-[300px] bg-gray-100 rounded-lg p-4">
      <div className={`${color} text-white px-4 py-2 rounded-t-lg mb-4`}>
        <h2 className="text-lg font-semibold">{title}</h2>
        <span className="text-sm opacity-90">({tasks.length})</span>
      </div>
      <SortableContext
        items={tasks.map((task) => task._id)}
        strategy={verticalListSortingStrategy}
      >
        <div ref={setNodeRef} className="space-y-3 min-h-[200px]">
          {tasks.length === 0 ? (
            <div className="text-center text-gray-400 py-8">
              No tasks in this column
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onTaskUpdate={onTaskUpdate}
              />
            ))
          )}
        </div>
      </SortableContext>
    </div>
  );
};

export default TaskColumn;
