import type { ReactNode } from "react";
import ScrollToTop from "../ui/ScrollToTop/ScrollToTop";
import Footer from "./Footer/Footer";

import Navbar from "./Navbar/Navbar";

type AppLayoutProps = {

    children: ReactNode;

};

export function AppLayout({ children }: AppLayoutProps) {

    return (

        <>

            <Navbar />

            <main>

                {children}

            </main>

            <Footer />

            <ScrollToTop />

        </>

    );

}