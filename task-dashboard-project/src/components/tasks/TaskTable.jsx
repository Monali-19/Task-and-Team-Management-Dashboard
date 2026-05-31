const TaskTable = ({
  tasks,
  handleEdit,
  handleDelete,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded-xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Title</th>
            <th>Description</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assigned User</th>
            <th>Due Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr
              key={task.id}
              className="border-t"
            >
              <td className="p-3">{task.title}</td>
              <td>{task.description}</td>
              <td>{task.priority}</td>
              <td>{task.status}</td>
              <td>{task.assignedUser}</td>
              <td>{task.dueDate}</td>

              <td className="space-x-2">
                <button
                  onClick={() =>
                    handleEdit(task)
                  }
                  className="bg-green-500 text-white px-3 py-1 rounded active:scale-95"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(task.id)
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded active:scale-95"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;