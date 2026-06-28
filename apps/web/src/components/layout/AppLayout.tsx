import Sidebar from "./Sidebar";
import Header from "./Header";

type Props = {
  children: React.ReactNode;
};

export default function AppLayout({ children }: Props) {
  return (
    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-950 min-h-screen">

        <Header />

        <main>
          {children}
        </main>

      </div>

    </div>
  );
}