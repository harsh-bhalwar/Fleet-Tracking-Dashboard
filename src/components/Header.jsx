export default function Header({ wsStatus }) {
    return (
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-gray-900 flex items-center gap-2">
              🚛 Fleet Tracking Dashboard
            </h1>
            <p className="text-xs text-gray-400 mt-0.5 font-medium tracking-wide">
              Real-time vehicle monitoring • LogiNext Case Study
            </p>
            <p>
                Made by: <a href="https://github.com/harsh-bhalwar" target="_blank" rel="noopener noreferrer" className="cursor-pointer text-blue-500">Harsh Bhalwar</a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`w-2 h-2 rounded-full ${
                wsStatus === "connected"
                  ? "bg-emerald-500 animate-pulse"
                  : "bg-red-400"
              }`}
            />
            <span
              className={`text-xs font-semibold ${
                wsStatus === "connected" ? "text-emerald-600" : "text-red-500"
              }`}
            >
              {wsStatus === "connected" ? "Live Updates Active" : "Reconnecting..."}
            </span>
          </div>
        </div>
      </header>
    );
  }
  