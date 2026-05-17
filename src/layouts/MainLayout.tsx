import { Outlet } from 'react-router-dom';
import Header from "../components/common/Header/Header.tsx";
import {Footer} from "../components/common/Footer/Footer.tsx";

export const MainLayout = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
        </>
    );
};