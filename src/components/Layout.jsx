// Sayfanın geleceği yer | Where the page is shown
import { Outlet } from "react-router";

// Ortak sayfa düzeni | Shared page layout
function Layout(){
    return(
        <div className="bg-wall min-h-screen text-light">
            <header>
                Header
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                Footer
            </footer>
        </div>
    )
}

export default Layout;