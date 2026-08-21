import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
    };

    return (
        <nav className="navbar">

            <Link to="/" className="logo">
                Voxspace
            </Link>

            <div className="nav-links">

            {token ? (
                <>
                    <Link to="/create-post">
                        Create Post
                    </Link>

                    {" | "}

                    <button onClick={logout}>
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <Link to="/login">
                        Login
                    </Link>

                    {" | "}

                    <Link to="/register">
                        Register
                    </Link>
                </>
            )}
        </div>
        </nav>
    );
}

export default Navbar;