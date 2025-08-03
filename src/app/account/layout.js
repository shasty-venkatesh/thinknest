import Sidebar from "@/components/Sidebar";

function Layout({ children }) {
  return (
    <div className="flex justify-start w-full mr-5">
      <Sidebar />
      {children}
    </div>
  );
}

export default Layout;
