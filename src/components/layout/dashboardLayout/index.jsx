import Sidebar from "../sidebar";

export default function Layout({ children }) {
  return (
    <div className="flex container-custom flex-col mt-20 min-h-screen z-10">
      <aside className="lg:fixed lg:left-0 z-0 lg:top-20 lg:h-full lg:w-1/5 w-full">
        <Sidebar />
      </aside>

      <main className="lg:ml-[20%] w-full lg:w-4/5 p-4">
        {children} {/* The child pages (like profile) will be rendered here */}
      </main>
      
    </div>
  );
}
