import React from "react";
import ResumeUpload from "./ResumeUpload";

const ResumeUploadExample = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Resume Upload</h2>
      <ResumeUpload onUpload={(file) => console.log("Uploaded:", file.name)} />
    </div>
  );
};

export default ResumeUploadExample;
