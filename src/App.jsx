import React from "react";
import dataOne from "./component/data";
import DataType from "./component/datapart";

import NavBar from "./component/header";
import SectionTwo from "./component/secondpart";
import ThirdPart from "./component/thirdpart";
import TinnyOne from "./component/tinnyone";
import VideoPart from "./component/ideo";
import ImagePart from "./component/imagecontrol";
import RepeatPart from "./component/repeatpart";
import SectionInfo from "./component/sectioninfinity";
import NewsLetter from "./component/newsletter";

import FooterOne from "./component/footer";

function App() {
  return (
    <>
      <NavBar />
      <SectionTwo />
      <ThirdPart />
      <TinnyOne />

      <div className="grid grid-cols-4 gap-2">
        {dataOne.map((item) => (
          <DataType key={item.id} {...item} />
        ))}
      </div>
      <VideoPart />
      <ImagePart />
      <RepeatPart />
      <SectionInfo />
      <NewsLetter />
      <FooterOne />
    </>
  );
}

export default App;
