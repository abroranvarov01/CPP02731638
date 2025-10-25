'use client'

import { useState } from 'react'

interface AccordionItem {
	label: string
	value: string
}

interface AccordionProps {
	title: string
	subtitle: string
	items: AccordionItem[]
}

const Accordion: React.FC<AccordionProps> = ({ title, subtitle, items }) => {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	const toggleAccordion = (): void => {
		setIsOpen(prev => !prev)
	}

	return (
		<div className="select">
			<div className="select-header" onClick={toggleAccordion}>
				<div className={`icon-select ${isOpen ? 'active' : ''}`}>
					<svg
						stroke="currentColor"
						fill="currentColor"
						strokeWidth={0}
						viewBox="0 0 1024 1024"
						height="1em"
						width="1em"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path d="M884 256h-75c-5.1 0-9.9 2.5-12.9 6.6L512 654.2 227.9 262.6c-3-4.1-7.8-6.6-12.9-6.6h-75c-6.5 0-10.3 7.4-6.5 12.7l352.6 486.1c12.8 17.6 39 17.6 51.7 0l352.6-486.1c3.9-5.3.1-12.7-6.4-12.7z" />
					</svg>
				</div>
				<div className="select-title">
					<p>{title}</p>
					<p><span>{subtitle}</span></p>
				</div>
			</div>

			<div
				className="select-content"
				style={{
					height: isOpen ? 'auto' : 0,
					overflow: 'hidden'
				}}
			>
				{items.map((item, index) => (
					<div key={index} className="select-content-el">
						<p>{item.label}:</p>
						<p>{item.value}</p>
					</div>
				))}
			</div>
		</div>
	)
}

export default Accordion