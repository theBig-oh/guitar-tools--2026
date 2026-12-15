import { useRef } from 'react'
import type { ReactNode } from 'react'

// ============================================================
// INSTRUCTION CONTENT: edit the text here.
// Each entry is one section in the modal. Add, remove or reorder freely.
// `body` can be plain text or JSX, e.g. <>Use the <b>♯/♭</b> button...</>
// ============================================================
const instructionTitle: string = 'How it works'

const instructionIntro: ReactNode = 'This tool is made for guitarists who are trying to learn their scales, or ones who are trying to figure out their ways through new tunings. Learn where your scales fall using color coded intervals, and make that solo sound great.'

const instructionSections: { title: string; body: ReactNode }[] = [
	{ title: 'Tuning', 			body: 'Tune your guitar with either Custom Tuning by selecting on the dropdown for each string, or choose a number of popular Alternate Tunings.' },
	{ title: 'Accidentals', 	body: 'Switch from Flats (\u266D) to Sharps (\u266F) or vice versa! ' },
	{ title: 'Scale and root', 	body: 'Choose a Root (Defaults to C), and choose one of scales in the dropdown (Defaults to Major).' },
	{ title: 'Intervals', 		body: 'Learn your scale intervals with the help of color coding' },
	{ title: 'Contact', 		body: 'Any suggestions or feedback, please email at Oscar@thebigoh.net' },
]
// ============================================================


function Instructions() {
	const dialogRef = useRef<HTMLDialogElement>(null)

	const open = () => dialogRef.current?.showModal()
	const close = () => dialogRef.current?.close()

	return (
		<>
			<button
				type="button"
				aria-haspopup="dialog"
				onClick={open}
				className="instructions--open fixed bottom-3 right-3 z-40 size-10 rounded-full border bg-white font-black text-black"
			>
				?
			</button>

			<dialog
				ref={dialogRef}
				aria-labelledby="instructions-title"
				// a click on the backdrop lands on the <dialog> itself, so close then
				onClick={e => { if (e.target === dialogRef.current) close() }}
				className="instructions--dialog m-auto w-[90vw] max-w-lg max-h-[85vh] overflow-y-auto border bg-white p-0 text-black backdrop:bg-black/50"
			>
				<div className="p-6">
					<div className="mb-2 flex items-start justify-between gap-4">
						<h2 id="instructions-title" className="font-black">{instructionTitle}</h2>
						<button type="button" onClick={close} aria-label="Close instructions" className="border px-2">
							{'✕'}
						</button>
					</div>

					<p className="mb-5 border-b-1 pb-[1rem]">{instructionIntro}</p>

					{instructionSections.map(section => (
						<section key={section.title} className="mb-4">
							<h3 className="font-black">{section.title}</h3>
							<p>{section.body}</p>
						</section>
					))}

					<button type="button" onClick={close} className="border px-3 py-1">Got it</button>
				</div>
			</dialog>
		</>
	)
}


export default Instructions
