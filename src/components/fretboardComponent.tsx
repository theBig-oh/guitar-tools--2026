import GuitarString from './guitarString'
import fretboardImg from '../assets/images/fretboard.png'
import data from '../data/data'

type Props = {
	sharps: boolean
	tuningArray: number[]
	scaleNotes: number[]
	scaleRoot: number
}

function FretboardComponent({sharps, tuningArray, scaleNotes, scaleRoot} : Props) {
	const musicNotes = data.musicalNotes[sharps ? 0 : 1]

	return (
		// Mobile: portrait outer box, landscape board rotated 90deg inside it. lg:contents drops the outer box on desktop.
		<div className="fretboard-outer relative w-2/3 max-w-[260px] mx-auto aspect-[225/1624] [container-type:size] lg:contents">
			<div className={`fretboard-wrapper flex flex-col bg-size-[100%_100%] bg-center bg-no-repeat bg-transparent absolute left-full top-0 origin-top-left rotate-90 w-[100cqh] h-[100cqw] lg:left-auto lg:origin-center lg:w-[75vw] lg:h-64 lg:order-2 lg:rotate-[25deg] lg:top-1/3 lg:absolute lg:right-1/8 lg:shadow-[8px_12px_14px_1px_rgb(0,0,0,0.55)]`}
				style={{backgroundColor: '#5b3515',
						backgroundImage: `url(${fretboardImg})`}}
			>
				{
					tuningArray.map((openNote, i) => (
						<GuitarString
							key={i}
							openNote={openNote}
							scaleNotes={scaleNotes}
							scaleRoot={scaleRoot}
							musicNotes={musicNotes}
						/>
					))
				}
			</div>
		</div>
	)
}


export default FretboardComponent;