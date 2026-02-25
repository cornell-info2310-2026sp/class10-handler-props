import { useId, useState } from "react"

export default function AccordionItem({ title, children }) {

  // Accessibility: generate unique IDs for aria attributes
  const id = useId()
  const triggerId = `accordion-trigger-${id}`
  const contentId = `accordion-content-${id}`

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          className="accordion-trigger"
          aria-controls={contentId}
          id={triggerId}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          <span className="accordion-title">
            {title}
            <span className="accordion-icon" />
          </span>
        </button>
      </h3>

      <div id={contentId} role="region" aria-labelledby={triggerId} className="accordion-panel" hidden={!isExpanded}>
        {children}
      </div>
    </>
  )
}
