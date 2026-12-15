import data from '../data/data'

type Props = {
	openNote: number
	scaleNotes: number[]
	scaleRoot: number
	musicNotes: string[]
}

const imgSizes = { // Gonna have to mess around with this for responsiveness
	desktopW: 1624,
}

const nutPosition = { // same with this
	desktop: 30,
}

const fretDistance = {
	desktop: [
				158, 275, 378, 490, 
				558, 660, 725, 800, 
				870, 940, 1000, 1060,
                1130, 1170, 1228, 1290, 
                1332, 1392, 1442, 1483, 
                1527, 1563, 1600, 1630
	],
}

const edges = {
	desktop: [nutPosition.desktop, ...fretDistance.desktop]
}


const desktopFretWidths = fretDistance.desktop.map((fret, i) => ((fret - edges.desktop[i]) / imgSizes.desktopW) * 100); 


function GuitarString({openNote, scaleNotes, scaleRoot, musicNotes} : Props) {
	const fretAmount = Array.from({ length: 24}, (_, fret) => (openNote + fret) % 12)


	const renderMarker = (note: number) => {
	  const interval = data.scaleIntervals[(note - scaleRoot + 12) % 12 ]
	  return (
	    <span title={interval.name} className={`z-10 flex size-6 items-center justify-center text-xs font-bold -rotate-90 lg:rotate-0 ${!scaleNotes.includes(note) ? null : `${interval.intClass[0]} rounded-full text-white`}`}>
	      {musicNotes[note]}
	    </span>
	  )
	}

	return (
		<>
			<div className="string-wrapper flex relative flex-1 items-center" style={{ paddingLeft: `${(nutPosition.desktop / imgSizes.desktopW) * 100}%`}}>
			    <div className="absolute inset-x-0 top-1/2 h-px bg-gray-400" />

			    <div className="absolute inset-y-0 flex items-center justify-center -translate-x-1/2 text-black"
			         style={{ left: `${(nutPosition.desktop / 2 / imgSizes.desktopW) * 100}%` }}>
			      		{renderMarker(openNote)}
			    </div>
				{
					desktopFretWidths.map((wid, i) => { // Using the values from desktopFretWidths to space out each note into the middle of the fret
						const fret = i + 1
						const note = (openNote + fret) % 12
						const isRoot = scaleRoot
						const isScaled = scaleNotes.includes(note);

						return (

							<div key={fret} className={`relative flex items-center justify-center text-md text-[white] bg-[#66666666] fretNum-${i} fretVal-${fretDistance.desktop[i]} ${scaleNotes.includes(note) ? 'scaled-note font-black ' : null}`} style={{width: `${wid}%`}}>
								{renderMarker(note)}
							</div>

						)
					})

				}
			</div>
		</>
	)
}


export default GuitarString;