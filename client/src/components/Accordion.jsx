import AccordionItem from "./AccordionItem"

export default function Accordion() {
  return (
    <div id="accordionGroup" className="accordion">
      <AccordionItem title="What is a galaxy?" >
        <p>
          A galaxy is a huge collection of stars, gas, and dust held together by gravity.
          Our solar system is part of the Milky Way galaxy.
        </p>
      </AccordionItem>

      <AccordionItem title="How do black holes work?" >
        <p>
          A black hole is a region of space where gravity is so strong that nothing,
          not even light, can escape once it crosses the event horizon.
        </p>
      </AccordionItem>

      <AccordionItem title="What is a pulsar?" >
        <p>
          A pulsar is a rapidly rotating neutron star that emits beams of radiation.
          As it spins, those beams sweep across space like a lighthouse signal.
        </p>
      </AccordionItem>
    </div>
  )
}
