import { SafeAreaProvider } from "react-native-safe-area-context";

import News from "./components/News";

export default function App() {
  return (
    <SafeAreaProvider>
      <News />
    </SafeAreaProvider>
  );
}
