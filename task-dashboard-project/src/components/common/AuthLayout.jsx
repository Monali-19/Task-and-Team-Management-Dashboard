const AuthLayout = ({ children }) => {
  return (
    <div className="grid lg:grid-cols-2 min-h-screen">

      {/* Left Side */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white p-10">

        <h1 className="text-5xl font-bold mb-6">
          TaskFlow
        </h1>

        <p className="text-lg text-center max-w-md mb-10">
          Manage Tasks, Teams and Projects efficiently
          with a modern dashboard experience.
        </p>

        {/* Dashboard Preview */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 w-full max-w-md border border-white/20 shadow-2xl">

          <div className="flex justify-between mb-4">
            <div className="h-3 w-3 rounded-full bg-red-400"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
            <div className="h-3 w-3 rounded-full bg-green-400"></div>
          </div>

          <div className="space-y-4">

            <div className="bg-white/20 p-4 rounded-lg">
              <div className="flex justify-between">
                <span>Project Progress</span>
                <span>75%</span>
              </div>

              <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                <div className="bg-white h-2 rounded-full w-3/4"></div>
              </div>
            </div>

            <div className="bg-white/20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">
                Team Members
              </h3>

              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-pink-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-green-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-yellow-400 border-2 border-white"></div>
                <div className="w-10 h-10 rounded-full bg-blue-400 border-2 border-white"></div>
              </div>
            </div>

            <div className="bg-white/20 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">
                Tasks
              </h3>

              <div className="space-y-2">
                <div className="bg-white/20 p-2 rounded">
                  UI Design
                </div>

                <div className="bg-white/20 p-2 rounded">
                  API Integration
                </div>

                <div className="bg-white/20 p-2 rounded">
                  Testing
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Right Side Form */}
      <div className="flex items-center justify-center bg-slate-50 p-4">

        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          {children}
        </div>

      </div>

    </div>
  );
};

export default AuthLayout;