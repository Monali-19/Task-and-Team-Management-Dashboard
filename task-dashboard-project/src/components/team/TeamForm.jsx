const TeamForm = ({
  memberForm,
  handleMemberChange,
  handleMemberSubmit,
}) => {
  return (
    <form
      onSubmit={handleMemberSubmit}
      className="grid md:grid-cols-3 gap-4 mb-6"
    >
      <input
        type="text"
        name="name"
        placeholder="Member Name"
        value={memberForm.name}
        onChange={handleMemberChange}
        className="border p-4 rounded-lg"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={memberForm.email}
        onChange={handleMemberChange}
        className="border p-3 rounded-lg"
        required
      />

      <input
        type="text"
        name="role"
        placeholder="Role"
        value={memberForm.role}
        onChange={handleMemberChange}
        className="border p-3 rounded-lg"
        required
      />

      <button
        type="submit"
        className="bg-purple-600 text-white px-4 py-3 rounded-lg active:scale-95"
      >
        Add Member
      </button>
    </form>
  );
};

export default TeamForm;