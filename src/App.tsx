import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'

//Components
import TuningComponent from './components/tuningComponent'
import ScaleComponent from './components/scaleComponent'
import FretboardComponent from './components/fretboardComponent'
import Instructions from './components/instructions'

// Music Data - Tunings/Notes/Scales
import data from './data/data'

import './App.scss'





function App() {
  const [currentScale, setScale] = useState<number | null>(0);
  const [currentTuning, setTuning] = useState<number | null>(0);
  const [flatSharp, setFlatSharp] = useState(true);
  const [controlsOpen, setControlsOpen] = useState(false); // mobile slide-in drawer
  const [tuningArray, setTuningArray] = useState<number[]>(data.altTunings[0].forumla);
  const [scaleArray, setScaleArray] = useState<number[]>(data.musicScales[0].scale); // Prob don't need this...

  const [scaleRoot, setScaleRoot] = useState(3) // Start at C
  const scaleNotes = data.musicScales[currentScale].scale.map(i => (scaleRoot + i) % 12); // Gets the proper scale degrees based on root note
  const currentScaleName = data.musicScales[currentScale].name
  const currentMusicNotes = data.musicalNotes[flatSharp ? 0 : 1]

  const changeString = (stringIndex: number, noteVal: number) => setTuningArray(prev => prev.map((val, index) => (index === stringIndex ? noteVal : val))) // Changes the individual string based on index value

  const changePreset = (presetIndex: number) => { // Change based on which group alt tuning
    setTuning(presetIndex)
    setTuningArray(data.altTunings[presetIndex].forumla)
  }
  

  const musicScales: number[] = data.musicScales[currentScale];
  const altTunings: number[] = data.altTunings[currentTuning];

  return (
    <div className=" w-full flex flex-col lg:flex-row lg:h-[100vh] lg:w-[100vw] lg:justify-between">
      <button type="button"
              aria-expanded={controlsOpen}
              aria-controls="controls-drawer"
              onClick={() => setControlsOpen(open => !open)}
              className="fixed top-3 left-3 z-40 border bg-white px-3 py-1 lg:hidden">
        {controlsOpen ? '✕' : '☰'}
      </button>

      <Instructions />

      {controlsOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden"
             onClick={() => setControlsOpen(false)} />
      )}

      <div id="controls-drawer"
           className={`fixed inset-y-0 left-0 z-30 w-[85vw] max-w-sm overflow-y-auto bg-white pt-14 transition-transform duration-300 lg:contents ${controlsOpen ? 'translate-x-0' : '-translate-x-full invisible lg:visible'}`}>
      <TuningComponent sharps={flatSharp}
                       currentTuning={currentTuning}
                       tuningArray={tuningArray} 
                       onChange={setTuning}
                       onStringChange={changeString}
                       onPresetChange={changePreset}
                       altTunings={altTunings}
                       onflatSharpChange={setFlatSharp}
                     />
      <ScaleComponent className="" sharps={flatSharp}
                      currentScaleName={currentScaleName} 
                      currentScale={scaleNotes} 
                      onScaleChange={setScale}
                      onScalePresetChange={setScaleArray}
                      scaleRoot={scaleRoot}
                      onScaleRootChange={setScaleRoot}
                    />
      </div>

      <FretboardComponent className="" 
                          sharps={flatSharp}
                          currentTuning={currentTuning}
                          currentScale={currentScale}
                          tuningArray={tuningArray}
                          scaleNotes={scaleNotes}
                          scaleRoot={scaleRoot} />
    </div>
  )
}

export default App
