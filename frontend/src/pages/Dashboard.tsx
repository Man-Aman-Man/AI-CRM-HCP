import InteractionForm from "../components/InteractionForm";
import ChatPanel from "../components/ChatPanel";

function Dashboard() {
  return (
    <div className="h-screen bg-slate-100 p-5">
      <div className="flex gap-5 h-full">

        <div className="w-[70%]">
          <InteractionForm />
        </div>

        <div className="w-[30%]">
          <ChatPanel />
        </div>

      </div>
    </div>
  );
}

export default Dashboard;