import { Link } from "react-router-dom";


function Navbar(){

    return(

        <nav>

            <h2>
                SkillSwap AI 🚀
            </h2>


            <div>

                <Link to="/">
                    Home
                </Link>

                {" | "}

                <Link to="/search">
                    Find Skills
                </Link>

                {" | "}

                <Link to="/login">
                    Login
                </Link>

                {" | "}

                <Link to="/register">
                    Register
                </Link>

            </div>

        </nav>

    )

}


export default Navbar;