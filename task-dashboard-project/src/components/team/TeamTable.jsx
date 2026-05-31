const TeamTable = ({ members }) => {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full bg-white rounded-xl">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
          </tr>
        </thead>

        <tbody>
          {members.map((member) => (
            <tr
              key={member.id}
              className="border-t"
            >
              <td className="p-4 pl-30 ">
                {member.name}
              </td>

              <td className="p-4 pl-30">{member.email}</td>

              <td className="p-4 pl-30">{member.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeamTable;