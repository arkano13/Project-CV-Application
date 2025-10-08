import { Formsection } from "../formSection.jsx";
import "../styles/cards.css";
import { useRef, useState } from "react";
import EditSaveButtons from "./editSaveButtons.jsx";


function Education({ setSavedEdu }) {
  const [EducationData, setEducationData] = useState({
    schoolName: "",
    titleOfStudy: "",
    dateOfStudy: "",
  });

  const [saveinfo, setSaveInfo] = useState(null);

  const [isvisible, setIsVisible] = useState(true);

  const schoolNameRef = useRef(null);
  const titleOfStudyRef = useRef(null);
  const dateOfStudyRef = useRef(null);  

  function handlechange(e) {
    const { name, value } = e.target;
    setEducationData((prevdata) => ({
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
    setSavedEdu(EducationData);
    setIsVisible(false);
    setSaveInfo({ ...EducationData });

    setEducationData({
      schoolName: "",
      titleOfStudy: "",
      dateOfStudy: "",
    });
  }

  function handleEdit() {
    setIsVisible(true);
    setEducationData(saveinfo);
  }

  const isDisabled =
    !EducationData.schoolName ||
    !EducationData.titleOfStudy ||
    !EducationData.dateOfStudy;

  return (
    <div className="cards-section">
      <div className={!isvisible ? "hidden-generalinfo" : ""}>
        <Formsection
          label={"School Name: "}
          type={"text"}
          placeholder={"School Name"}
          className={"education"}
          name={"schoolName"}
          value={EducationData.schoolName}
          onChange={handlechange}
          inputRef={schoolNameRef}
          onKeyDown={(e) => handleEnter(e, titleOfStudyRef)}
        />

        <Formsection
          label={"Title of Study Name: "}
          type={"text"}
          placeholder={"Title of Study Name"}
          className={"education"}
          name={"titleOfStudy"}
          value={EducationData.titleOfStudy}
          onChange={handlechange}
          inputRef={titleOfStudyRef}
          onKeyDown={(e) => handleEnter(e, dateOfStudyRef)}
        />

        <Formsection
          label={"Date of Study: "}
          type={"date"}
          className={"education"}
          name={"dateOfStudy"}
          value={EducationData.dateOfStudy}
          onChange={handlechange}
          inputRef={dateOfStudyRef}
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

export default Education;
