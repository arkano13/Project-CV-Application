import { Formsection } from "../formSection.jsx";
import "../styles/cards.css";
import { useRef, useState } from "react";
import EditSaveButtons from "./editSaveButtons.jsx";

function GeneralInfo({ setSavedInfo }) {
  const [GeneralInfoData, setGeneralInfoData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    address: "",
  });

  const [saveinfo, setSaveInfo] = useState(null);

  const [isvisible, setIsVisible] = useState(true);

  const fulllNameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const addressRef = useRef(null);

  function handleEnter(e, nextRef) {
    if (e.key === "Enter") {
      e.preventDefault();
      if (nextRef && nextRef.current) {
        nextRef.current.focus();
      }
    }
  }
  function handleSave() {
    setSavedInfo(GeneralInfoData);
    setSaveInfo({ ...GeneralInfoData });
    setIsVisible(false);
    setGeneralInfoData({
      fullName: "",
      email: "",
      phoneNumber: "",
      address: "",
    });
  }

  function handlechange(e) {
    const { name, value } = e.target;
    setGeneralInfoData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  }

  function handleEdit() {
    setIsVisible(true);
    setGeneralInfoData(saveinfo);
  }

  const isDisabled =
    !GeneralInfoData.fullName ||
    !GeneralInfoData.email ||
    !GeneralInfoData.phoneNumber ||
    !GeneralInfoData.address;

  return (
    <div className="cards-section">
      <div className={!isvisible ? "hidden-generalinfo" : ""}>
        <Formsection
          label={"full Name : "}
          type={"text"}
          placeholder={"full Name"}
          className={"education"}
          name="fullName"
          value={GeneralInfoData.fullName}
          onChange={handlechange}
          inputRef={fulllNameRef}
          onKeyDown={(e) => handleEnter(e, emailRef)}
        />

        <Formsection
          label={"Email "}
          type={"email"}
          placeholder={"Email"}
          className={"education"}
          name="email"
          value={GeneralInfoData.email}
          onChange={handlechange}
          inputRef={emailRef}
          onKeyDown={(e) => handleEnter(e, phoneRef)}
        />

        <Formsection
          label={"Phone Number: "}
          type={"phone"}
          placeholder={"Phone Number"}
          className={"education"}
          name="phoneNumber"
          value={GeneralInfoData.phoneNumber}
          onChange={handlechange}
          inputRef={phoneRef}
          onKeyDown={(e) => handleEnter(e, addressRef)}
        />

        <Formsection
          label={" Address: "}
          type={"text"}
          placeholder={" Address"}
          className={"education"}
          name="address"
          value={GeneralInfoData.address}
          onChange={handlechange}
          inputRef={addressRef}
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

export default GeneralInfo;
