import { AgentBrainPanel } from "../panels/AgentBrainPanel";
import { EditorPane } from "../editor/EditorPane";
import { Sidebar } from "../sidebar/Sidebar";
import { TitleBar } from "./TitleBar";

export function Workspace() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <TitleBar />
      <div className="flex min-h-0 flex-1 border-t border-[var(--color-lumen-border)]">
        <Sidebar />
        <EditorPane />
        <AgentBrainPanel />
      </div>
    </div>
  );
}
