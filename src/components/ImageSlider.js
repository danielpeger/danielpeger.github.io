import React, { useState, useRef } from "react"
import styled from "styled-components"
import Img from "gatsby-image"
import { useAsset } from "../utils/projectCommon"

const Container = styled.div`
  display: grid;
  cursor: col-resize;
`

const SliderImg = styled(Img)`
  width: 100%;
  grid-column: 1;
  grid-row: 1;
`

const SecondImg = styled(SliderImg)`
  clip-path: inset(0 0 0 ${props => props.progress * 100}%);
`

export default function ImageSlider({ firstImagePath, secondImagePath }) {
  const [progress, setProgress] = useState(0.5)
  const slider = useRef(null)

  function handleMouseMove(e) {
    let { offsetX } = e.nativeEvent
    const width = slider.current.scrollWidth
    const progressToSet = Math.max(0, Math.min(1, offsetX / width))
    setProgress(progressToSet)
  }

  return (
    <Container onMouseMove={handleMouseMove} ref={slider}>
      <SliderImg fluid={useAsset(firstImagePath)} progress={progress} />
      <SecondImg fluid={useAsset(secondImagePath)} progress={progress} />
    </Container>
  )
}
