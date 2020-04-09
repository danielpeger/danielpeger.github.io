import React, { useState, useRef } from "react"
import styled, { keyframes } from "styled-components"
import media from "../utils/media"
import Button from "../components/Button"
import ReplayIcon from "../../static/icon/replay.svg"

const Container = styled.div`
  position: relative;
`

const VideoElement = styled.video`
  display: block;
  width: 100%;
`

const ReplayIconWithMargin = styled(ReplayIcon)`
  margin-right: var(--8xs);
  margin-bottom: -2px;
`

const fadeIn = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`

const ReplayButton = styled(Button)`
  position: absolute;
  display: ${props => (props.show ? "block" : "none")};
  animation: ${fadeIn} 0.4s ease-out;
  ${media.xSmallOnly`
    bottom: var(--3xs);
    right: var(--xs);
  `}
  ${media.smallUp`
    bottom: var(--m);
    right: var(--l);
  `}
`

export default function Video({ src, loop = false, className }) {
  const video = useRef(null)
  const [shopwReplay, setShowReplay] = useState(false)

  function handleEnd() {
    if (!loop) {
      setShowReplay(true)
    }
  }

  function replay() {
    video.current.currentTime = 0
    video.current.play()
    setShowReplay(false)
  }

  return (
    <Container>
      <VideoElement
        ref={video}
        autoPlay="autoplay"
        muted
        playsInline={true}
        className={className}
        onEnded={handleEnd}
        loop={loop}
      >
        <source src={src} type="video/mp4" />
      </VideoElement>
      <ReplayButton show={shopwReplay} onClick={replay}>
        <ReplayIconWithMargin />
        Replay
      </ReplayButton>
    </Container>
  )
}
