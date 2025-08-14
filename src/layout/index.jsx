import Header from "./header/Header"
import Footer from "./footer/Footer"
import { Outlet } from "react-router-dom"

export const MainLayout = () => {
    return (
        <>
            <Header />
            <main className="site_main">
                <Outlet />
            </main>
            <Footer />
        </>
    )
}
