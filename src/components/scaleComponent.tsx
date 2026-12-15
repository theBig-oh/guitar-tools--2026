import data from '../data/data'

type Props = {
	sharps: boolean,
	currentScaleName: string
	currentScale: number,
	scaleArray: number[],
	onScaleChange: (scaleIndex: number) => void,
	onScalePresetChange: (index: number) => void,
	scaleRoot: number,
	onScaleRootChange: (scaleRootIndex: number) => void
}

function ScaleComponent({sharps, currentScaleName, currentScale, onScaleChange, onScalePresetChange, scaleRoot, onScaleRootChange}) : Props  {

	const musicNotes = data.musicalNotes[sharps ? 0 : 1];

	return (
		<>
			<div className="scale-wrapper lg:w-[600px] border lg:order-3 lg:self-start flex flex-row flex-wrap p-[1rem]">
				<div className="scale-display w-full mb-2">
					<div className="w-full font-black">
						Current Scale:
					</div>
					<div className="flex flex-wrap flex-row">
						{ 
					
							currentScale.map((noteVal) => {
							  const interval = data.scaleIntervals[(noteVal - scaleRoot + 12) % 12]
							  return (
							    <div key={noteVal} className={`flex flex-col w-1/4 mb-[0.25rem] flex-wrap text-left lg:flex-1 min-w-0 text-black text-[0.75rem] font-black `}>
							      <span className={`w-full h-3 block ${interval.intClass[0]} `}></span> <span>{musicNotes[noteVal]}</span> <span className={`${interval.intClass[0]}--border pl-[0.25rem] border-l-[0.5rem] flex-1 h-auto`}>{interval.name}</span>
							    </div>
							  )
							})
						}
					</div>				
				</div>

				<div className="scale-controls mt-2">
					<div className="scale--root">
						<div className="w-full font-black">
							Choose <span>root note</span>:
						</div>


						<select className="scale--root-display border-b-1 border-l-1"
								value={scaleRoot}
								onChange={e => onScaleRootChange(Number(e.target.value))}>
								{
									musicNotes.map((note, n) => (
										<option key={n} value={n}>{note}</option>
									))
								}
						</select>
					</div>

					<div className="scale-preload mt-1">
						<div className="w-full font-black">
							Choose <span>scale</span>:
						</div>

						<select value={currentScaleName}
								className="border-b-1 border-l-1"
						        onChange={e => onScaleChange(
						          data.musicScales.findIndex(s => s.name === e.target.value)
						        )}>
						  {data.musicScales.map(scale => (
						    <option key={scale.name} value={scale.name}>{scale.name}</option>
						  ))}
						</select>
					</div>
				</div>

				<div className="circle-of-fifths hidden">
					svg that fills up with circle of fifths/fourths
				</div>
			</div>
		</>
	)
}


export default ScaleComponent;