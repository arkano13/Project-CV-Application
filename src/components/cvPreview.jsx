import "normalize.css";

import "./styles/cvPreview.css";

function Cvpreview({generalInfo, eduInfo, xpInfo}) {
  return (
    <div className="cv-preview">
      <h2>Curriculum vitae</h2>


      <div className="infoContainer">
        <h3>General Information </h3>
        <p>Full Name:  {generalInfo.fullName } </p>  
        <p>Email: {generalInfo.email } </p>
        <p>Phone Number: {generalInfo.phoneNumber} </p>
        <p>Address: {generalInfo.address}  </p>     
      </div>
      <div className="infoContainer">

        <h3>Education </h3>            
        <p>School Name: {eduInfo.schoolName} </p>        
        <p>Title of Study Name: {eduInfo.titleOfStudy} </p>
        <p>Date of Study: {eduInfo.dateOfStudy} </p>  
      </div>

      <div className="infoContainer">

        <h3>Practical Experience: </h3>         
        <p>Company Name: {xpInfo.companyName} </p>       
        <p>Position Title: {xpInfo.positionTitle} </p>
        <p>Main Tasks: {xpInfo.mainResponsibilities}</p>  
        <p>Skills Used: {xpInfo.skillsUsed} </p>  
      </div>
    </div>
  );
}

export default Cvpreview;
