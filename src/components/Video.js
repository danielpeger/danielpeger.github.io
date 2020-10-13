import React, { useState, useRef } from "react"
import styled, { keyframes, css } from "styled-components"
import media from "../utils/media"
import Button from "../components/Button"
import ReplayIcon from "../../static/icon/replay.svg"

const Container = styled.div`
  position: relative;

  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}

  ${props =>
    props.loading &&
    css`
      background: ${props => props.bgColor};
      &::after {
        content: "Loading...";
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        line-height: var(--xl);
        font-size: var(--m);
        font-weight: 400;
        font-variation-settings: "wght" var(--regular), "wdth" var(--wide);
        color: var(--white);
        background: var(--black);
        padding: 2px 8px;
        border-radius: 2px;
        animation: ${fadeIn} 0.4s ease-out;
        animation-delay: 1s;
        animation-fill-mode: both;
      }
    `}
`

const VideoElement = styled.video`
  display: block;
  width: 100%;
`

const ReplayIconWithMargin = styled(ReplayIcon)`
  margin-right: var(--4xs);
  ${media.largeDown`
    margin-bottom: -2px;
  `}
  ${media.xSmallOnly`
    height: var(--s);
  `}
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
    right: var(--xxs);
  `}
  ${media.smallUp`
    bottom: var(--m);
    right: var(--l);
  `}
`

export default function Video({ src, loop = false, bgColor, mask, className }) {
  const video = useRef(null)
  const [shopwReplay, setShowReplay] = useState(false)
  const [loading, setLoading] = useState(true)

  function handleEnd() {
    if (!loop) {
      setShowReplay(true)
    }
  }

  function setLoadingTrue() {
    setLoading(true)
  }

  function setLoadingFalse() {
    setLoading(false)
  }

  function replay() {
    video.current.currentTime = 0
    video.current.play()
    setShowReplay(false)
  }

  return (
    <Container loading={loading ? 1 : 0} bgColor={bgColor} mask={mask}>
      <VideoElement
        ref={video}
        preload="auto"
        autoPlay="autoplay"
        muted
        playsInline={true}
        className={className}
        onEnded={handleEnd}
        loop={loop}
        onLoadStart={setLoadingTrue}
        onCanPlayThrough={setLoadingFalse}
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
