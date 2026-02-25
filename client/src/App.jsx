import { useState } from 'react'

import Card from './components/Card'
import Alert from './components/Alert'
import Accordion from './components/Accordion'

export default function App() {
  const [flippedCard, setFlippedCard] = useState(null)

  return (
    <main>
      <Alert message="Welcome to the space gallery!" />

      <h2><abbr title="Frequently Asked Questions">FAQ</abbr></h2>
      <Accordion />

      <h2>Gallery</h2>
      <div className="gallery">
        <Card
          imgUri="/images/galaxy.webp"
          altText="galaxy"
          caption="A galaxy is a collection of stars, gas, and dust held together by gravity."
          citation="Microsoft Copilot"
          isFlipped={flippedCard === 'galaxy'}
        />

        <Card
          imgUri="/images/asteroid.webp"
          altText="asteroid"
          caption="An asteroid is a small rocky body that orbits the sun."
          isFlipped={flippedCard === 'asteroid'}
        />

        <Card
          imgUri="/images/black-hole.webp"
          altText="black hole"
          caption="A black hole, a region of space where gravity is so strong that nothing can escape it."
          isFlipped={flippedCard === 'black-hole'}
        />

        <Card
          imgUri="/images/cloud-nebulae.webp"
          altText="cloud nebulae"
          caption="A cloud of gas and dust in space."
          bgColor="#d8e0ff"
          isFlipped={flippedCard === 'cloud-nebulae'}
        />

        <Card
          imgUri="/images/distant-space.webp"
          altText="distant space"
          citation="Microsoft Copilot"
          bgColor="#c9f4e2"
          isFlipped={flippedCard === 'distant-space'}
        />

        <Card
          imgUri="/images/galaxy-collision.webp"
          altText="galaxy collision"
          caption="A galaxy collision is a cosmic event that occurs when two or more galaxies come close enough to interact gravitationally."
          isFlipped={flippedCard === 'galaxy-collision'}
        />

        <Card
          imgUri="/images/moon.webp"
          altText="moon"
          citation="Microsoft Copilot"
          isFlipped={flippedCard === 'moon'}
        />

        <Card
          imgUri="/images/pulsar.webp"
          caption="A pulsar is a rapidly rotating neutron star that emits beams of electromagnetic radiation."
          altText="pulsar"
          bgColor="#e3cef2"
          isFlipped={flippedCard === 'pulsar'}
        />

        <Card
          imgUri="/images/star-death.webp"
          altText="star death"
          caption="The death of a star is a natural part of its life cycle."
          isFlipped={flippedCard === 'star-death'}
        />

        <Card
          imgUri="/images/sun.webp"
          altText="sun"
          caption="The sun is a star at the center of our solar system."
          isFlipped={flippedCard === 'sun'}
        />
      </div>

      <h2>Controlled Inputs</h2>

      <label>
        <input type="checkbox" />
        Accept terms and conditions
      </label>

      <h2>Debug Info</h2>
      <p>{new Date().toLocaleString()}</p>
    </main>
  )
}
