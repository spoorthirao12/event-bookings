import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-lg sm:text-xl font-bold text-indigo-600">EventPlanner</Link>
                
                {/* Mobile Menu Button */}
                <button
                    className="md:hidden flex flex-col gap-1"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    <span className={`w-6 h-0.5 bg-gray-600 transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-gray-600 transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`w-6 h-0.5 bg-gray-600 transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex flex-wrap gap-2 sm:gap-4 items-center">
                    <Link to="/" className="text-gray-600 hover:text-indigo-600 text-sm lg:text-base">Events</Link>
                    {user ? (
                        <>
                            {(user.role === 'organizer' || user.role === 'admin') && (
                                <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 text-sm lg:text-base">Dashboard</Link>
                            )}
                            <Link to="/my-bookings" className="text-gray-600 hover:text-indigo-600 text-sm lg:text-base">Bookings</Link>
                            <button
                                onClick={logout}
                                className="text-gray-600 hover:text-indigo-600 text-sm lg:text-base"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-indigo-600 text-sm lg:text-base">Login</Link>
                            <Link to="/register" className="bg-indigo-600 text-white px-3 sm:px-4 py-2 rounded-md hover:bg-indigo-700 text-sm lg:text-base">Register</Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 md:hidden">
                        <div className="flex flex-col gap-2 p-4">
                            <Link to="/" className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setMobileMenuOpen(false)}>Events</Link>
                            {user ? (
                                <>
                                    {(user.role === 'organizer' || user.role === 'admin') && (
                                        <Link to="/dashboard" className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
                                    )}
                                    <Link to="/my-bookings" className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setMobileMenuOpen(false)}>My Bookings</Link>
                                    <button
                                        onClick={() => { logout(); setMobileMenuOpen(false); }}
                                        className="text-gray-600 hover:text-indigo-600 py-2 text-left"
                                    >
                                        Logout ({user.username})
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-gray-600 hover:text-indigo-600 py-2" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                                    <Link to="/register" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 text-center" onClick={() => setMobileMenuOpen(false)}>Register</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
