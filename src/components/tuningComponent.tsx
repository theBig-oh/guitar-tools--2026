import data from '../data/data'


type Props = {
	sharps: boolean,
	currentTuning: number,
	tuningArray: number[],
	onStringChange: (stringIndex: number, noteVal: number) => void,
	onPresetChange: (index: number) => void
	onflatSharpChange: boolean
	altTunings: void
}

function TuningComponent({ sharps, currentTuning, tuningArray, onStringChange, onPresetChange, altTunings, onflatSharpChange} : Props) {
	const musicNotes = data.musicalNotes[sharps ? 0 : 1];
	const musicTuned = data.altTunings[currentTuning];

	const matchIndex = data.altTunings.findIndex(t => 
		t.forumla.every((val, i) => val === tuningArray[i])
	)
	

	return (
		<>
			<div className="tuning--wrapper lg:w-[500px] border-t-1 border-r-1 lg:order-1 lg:self-end lg:pb-[4rem] lg:pl-[4rem] p-[2rem]">
				<div className="tuning--display mb-[1rem]">
					<div className="text-lg font-black">
						Current Tuning: 
					</div>

					{
						tuningArray.map((noteVal, i) => (
							<select 
								key={data.strings[i].name}
								className="tuning--display-notes border-t-1 border-r-1 border-b-1 mr-[0.5rem] italic"
								value={noteVal}
								onChange={e => onStringChange(i, Number(e.target.value))}
							>
								{musicNotes.map((note, n) => (
									<option key={n} value={n} className="bg-white"> {note} </option>
								))}
							</select>
						))
					}

					<div className="tuning--flatSharp mt-[1rem]">
						<div className="w-full mb-1 font-black">
							<span> Accidentals Toggle: </span>
						</div>
						<button className="change--flatSharp"
								type="button"
								aria-pressed={sharps}
								onClick={() => onflatSharpChange(!sharps)}
								className="border p-2 w-[50px] font-black h-[50px] flex overflow-hidden justify-center hover:bg-[#ccc] hover:cursor"
							>
								<span className="text-[1.5rem] self-start"> {sharps ? '\u266F' : '\u266D'} </span>


						</button>

					</div>
				</div>

				<div className="tuning--controls">
					<div className="text-lg font-black">
						Alternate Tunings:
					</div>

					<div className="tuning--preload">
						<select className="tuning--preload-tuning border italic "
								value={matchIndex}
								onChange={e => onPresetChange(Number(e.target.value))}>

								{matchIndex === -1 && <option value={-1} disabled>Custom</option>}
								{data.altTunings.map((tune, i) =>(
									<option key={tune.name} value={i}>{tune.name}</option>
								))}

							
						</select>
					</div>
				</div>
			</div>
		</>
	)
}

export default TuningComponent