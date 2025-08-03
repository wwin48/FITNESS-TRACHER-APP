import SearchBar from './SearchBar'
import User from './User'

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      {/* Logo / App Name */}
      <div className="text-2xl font-bold text-indigo-600">🏋️ Workout Tracker</div>

      {/* Right Side (Search + User) */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <div className="flex-grow sm:flex-grow-0 w-full sm:w-auto">
          <SearchBar />
        </div>
        <User />
      </div>
    </nav>
  )
}

export default Navbar
