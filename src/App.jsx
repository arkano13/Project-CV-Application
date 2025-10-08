    import "normalize.css";
    import "./components/styles/app.css";
    import Education from "./components/section/education.jsx";
    import Experience from "./components/section/experience.jsx";
    import GeneralInfo from "./components/section/generalInfo.jsx";
    import Cvpreview from "./components/cvPreview.jsx";
    import { useState } from "react";

    function App() {
      const [generalInfo, setGeneralInfo] = useState({});
      const [eduInfo, setEduInfo] = useState({});
      const [xpInfo, setXpInfo] = useState({});

      return (
        <div className="App">
          <div className="form-column">
            <GeneralInfo setSavedInfo={setGeneralInfo} />
            <Education setSavedEdu={setEduInfo} />
            <Experience setXpInfo={setXpInfo} />
          </div>

          <div className="preview-column">
            <Cvpreview
              generalInfo={generalInfo}
              eduInfo={eduInfo}
              xpInfo={xpInfo}
            />
          </div>
        </div>
      );
    }

    export default App;
