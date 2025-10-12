"use client";
import { useState } from "react";
import Welcome from "./components/Welcome";
import Moments from "./components/Moments";
import FunnyConfessions from "./components/FunnyConfessions";
import Memories from "./components/Shoutout";
import LoveLetter from "./components/LoveLetter";
import FirstMeeting from "./components/Memorable";
import MemorSection from "./components/Ending";
import Loader from "./components/Loader"; 
import Proposal from "./components/Proposal";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="w-full overflow-x-hidden bg-[#fdfaf6] text-[#3d3d3d]">
      {isLoading && <Loader onFinish={() => setIsLoading(false)} />}
      {!isLoading && (
        <>
          <Welcome />
          <Moments />
          <FunnyConfessions />
          <Memories />
          <FirstMeeting />
          <LoveLetter />
          <MemorSection />
          <Proposal />
        </>
      )}
    </div>
  );
}

export default App;
