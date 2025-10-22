import "./App.css";
import Deshboards from "./Deshboard/Deshboards";
import "./darkmood.css";
import { BioProvider } from "./hooks/ContextApi/ContextApi";
import "./responsive.css";
import "./HorizontalWork.css";

function App() {
  // const { NightMood, setNightMood } = useMainHooks();
  return (
    <BioProvider>
      <div className="Velzon_Deshboard ">
        <div className="velzon_inner_data">
          <Deshboards />
        </div>
      </div>
    </BioProvider>
  );
}

export default App;
