import { useEffect } from "react";
import { Workspace } from "./components/layout/Workspace";
import { subscribeSystemTheme, useSettingsStore } from "./stores/settingsStore";
import { useVaultStore } from "./stores/vaultStore";

function App() {
  const loadSettings = useSettingsStore((s) => s.load);
  const bootstrap = useVaultStore((s) => s.bootstrap);

  useEffect(() => {
    const unsubscribe = subscribeSystemTheme();
    void loadSettings();
    void bootstrap();
    return unsubscribe;
  }, [loadSettings, bootstrap]);

  return <Workspace />;
}

export default App;
