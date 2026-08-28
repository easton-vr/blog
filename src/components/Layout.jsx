import ResponsiveAppBar from "./navbar";
import "../App.css"

const Layout = ({ children }) => {
    return (
        <div className='app1'>
            <main>
                <ResponsiveAppBar />
                {children}
            </main>
        </div>
    )
}

export default Layout
