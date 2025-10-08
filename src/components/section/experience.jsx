import { Formsection } from "../formSection.jsx";
import "../styles/cards.css";
import { useRef, useState } from "react";
import EditSaveButtons from "./editSaveButtons.jsx";

function Experience({ setXpInfo }) {
  const [ExperienceData, setExperienceData] = useState({
    companyName: "",
    positionTitle: "",
    mainResponsibilities: "",
    skillsUsed: "",
  });

  const [saveinfo, setSaveInfo] = useState(null);

  const [isvisible, setIsVisible] = useState(true);

  const companyNameRef = useRef(null);
  const positionTitleRef = useRef(null);
  const mainResponsibilitiesRef = useRef(null);
  const skillsUsedRef = useRef(null);

  function handlechange(e) {
    const { name, value } = e.target;
    setExperienceData((prevdata) => ({
      ...prevdata,
      [name]: value,
    }));
  }

  function handleEnter(e, nextRef) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextRef && nextRef.current) {
        nextRef.current.focus();
      }
    }
  }

  function handleSave() {
    setXpInfo(ExperienceData);
    setSaveInfo({ ...ExperienceData });
    setIsVisible(false);
    setExperienceData({
      companyName: "",
      positionTitle: "",
      mainResponsibilities: "",
      skillsUsed: "",
    });
  }

  function handleEdit() {
    setIsVisible(true);
    setExperienceData(saveinfo);
  }

  const isDisabled =
    !ExperienceData.companyName ||
    !ExperienceData.positionTitle ||
    !ExperienceData.mainResponsibilities ||
    !ExperienceData.skillsUsed;

  return (
    <div className="cards-section">
      <div className={!isvisible ? "hidden-generalinfo" : ""}>
        <Formsection
          label={"Company Name : "}
          type={"text"}
          placeholder={"Company Name"}
          className={"education"}
          name={"companyName"}
          value={ExperienceData.companyName}
          onChange={handlechange}
          inputRef={companyNameRef}
          onKeyDown={(e) => handleEnter(e, positionTitleRef)}
        />

        <Formsection
          label={"Position Title: "}
          type={"text"}
          placeholder={"Position Title"}
          className={"education"}
          name={"positionTitle"}
          value={ExperienceData.positionTitle}
          onChange={handlechange}
          inputRef={positionTitleRef}
          onKeyDown={(e) => handleEnter(e, mainResponsibilitiesRef)}
        />

        <Formsection
          label={"Main Responsibilities : "}
          type={"text"}
          placeholder={"Main Responsibilities"}
          className={"education"}
          name={"mainResponsibilities"}
          value={ExperienceData.mainResponsibilities}
          onChange={handlechange}
          inputRef={mainResponsibilitiesRef}
          onKeyDown={(e) => handleEnter(e, skillsUsedRef)}
        />

        <Formsection
          label={"Skills Used: "}
          type={"text"}
          placeholder={"Skills Used"}
          className={"education"}
          name={"skillsUsed"}
          value={ExperienceData.skillsUsed}
          onChange={handlechange}
          inputRef={skillsUsedRef}
          onKeyDown={(e) => handleEnter(e, null)}
        />
      </div>
      <EditSaveButtons
        onSave={handleSave}
        onEdit={handleEdit}
        isDisabled={isDisabled}
      />
    </div>
  );
}

export default Experience;
