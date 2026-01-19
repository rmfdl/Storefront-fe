import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}