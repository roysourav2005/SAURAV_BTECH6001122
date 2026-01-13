import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format } from 'date-fns';
import TaskModal from './TaskModal';
import { useState } from 'react';

const TaskCard = ({ task, onTaskUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className="bg-white p-4 rounded-lg shadow-md cursor-move hover:shadow-lg transition-shadow mb-3"
        onClick={() => setIsModalOpen(true)}
      >
        <h3 className="font-semibold text-gray-800 mb-2">{task.title}</h3>
        {task.description && (
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {task.description}
          </p>
        )}
        <div className="flex items-center justify-between mt-3">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              task.status
            )}`}
          >
            {task.status}
          </span>
          {task.dueDate && (
            <span className="text-xs text-gray-500">
              {format(new Date(task.dueDate), 'MMM dd, yyyy')}
            </span>
          )}
        </div>
      </div>
      {isModalOpen && (
        <TaskModal
          task={task}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onUpdate={onTaskUpdate}
        />
      )}
    </>
  );
};

export default TaskCard;
