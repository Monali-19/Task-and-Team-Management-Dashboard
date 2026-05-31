const TaskForm = ({
  formData,
  handleChange,
  handleSubmit,
  isEditing,
}) => {
  return (
    <form
      onSubmit={handleSubmit}
      className="grid md:grid-cols-2 gap-4"
    >
      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={formData.title}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <input
        type="text"
        name="assignedUser"
        placeholder="Assigned User"
        value={formData.assignedUser}
        onChange={handleChange}
        className="border p-3 rounded-lg"
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        className="border p-3 rounded-lg md:col-span-2"
        required
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white rounded-lg px-4 py-3"
      >
        {isEditing ? "Update Task" : "Create Task"}
      </button>
    </form>
  );
};

export default TaskForm;