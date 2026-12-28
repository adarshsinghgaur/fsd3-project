import { Outlet } from "react-router";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 md:flex">
      <Sidebar />
      <div className="min-w-0 flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>
        <footer className="border-t border-slate-200 bg-white py-3 text-center text-sm text-slate-600">
          Submitted by <em>Adarsh Singh</em> | Roll No: <em>2500320100061</em>
        </footer>
      </div>
    </div>
  );
}

export default AppLayout;
