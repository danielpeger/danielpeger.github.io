import React, { useRef, useState, useEffect } from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled, { css } from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import Section from "../components/Section"
import Flickity from "react-flickity-component"
import Video from "../components/video"

const FlickityElement = styled(Flickity)`
  grid-column: 1 / -1;
  overflow: hidden;
	tap-highlight-color: transparent;
  user-select: none;

  ${media.smallDown`
    backface-visibility: hidden;
    transform: translate3d(0, 0, 0);
  `}
  
  .flickity-viewport {
    cursor: move;
    cursor: -webkit-grab;
    cursor: grab;
  }
  .flickity-viewport.is-pointer-down {
    cursor: -webkit-grabbing;
    cursor: grabbing;
  }

  :focus {
    outline: none;
  }

  button {
    all: initial;
    position: absolute;
    top: 50%;
    cursor: pointer;
    user-select: none;
  
    &:hover {
      filter: brightness(103%);
    }

    &:active {
      filter: brightness(106%);
    }

    :focus {
      outline-color: var(--black);
      outline-style: dashed;
      outline-width: 3px;
    }

    ${media.smallDown`
      display: none;
    `}
    ${media.mediumOnly`
      padding: var(--4xs);
    `}
    ${media.largeUp`
      padding: var(--xxs);
    `}
  
    svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
      margin-top: 15%;

      path {
        transform: scale(5);
      }
    }
  }

  button.previous {
    left: 0;
    
    ${media.mediumUp`
      display: ${props => (props.hidePreviousButton ? "none" : "flex")};
    `}
    ${media.mediumOnly`
      transform: translate(0,-50%);
    `}
    ${media.largeUp`
      transform: translate(-100%, -50%);
    `}
  }

  button.next {
    right: 0;

    ${media.mediumUp`
      display: ${props => (props.hideNextButton ? "none" : "flex")};
    `}
    ${media.mediumOnly`
      transform: scaleX(-1) translate(0,-50%);
    `}
    ${media.largeUp`
      transform: scaleX(-1) translate(-100%, -50%);
    `}
  }
`

const ImageContainer = styled.div`
  mask-image: url(${props => `/imageMask${props.bgIndex}.png`});
  mask-size: 100% 100%;
  margin-right: var(--8xs);

  ${media.xSmallOnly`
    width: calc(100% - (2 * var(--m)));
  `}
  ${media.smallOnly`
    width: calc(100% - (2 * var(--xxl)));
  `}
  ${media.mediumUp`
    width: 100%;
  `}
`

const CarouselSection = styled.section`
  position: relative;

  ${media.xSmallOnly`
    width: 100vw;
    margin-bottom: var(--s);
  `}
  ${media.smallOnly`
    width: 100vw;
  `}
  ${media.smallUp`
    margin-bottom: var(--l);
  `}

  ${props =>
    props.multiImage &&
    css`
      ${media.xSmallOnly`
        margin-left: calc(-1 * var(--m));
      `}
      ${media.smallOnly`
        margin-left: calc(-1 * var(--xxl));
      `}
    `}
`

const flickityOptions = {
  pageDots: false,
  arrowShape:
    "M8.72 2.16L3.82 7h13.92c.35 0 .35 2.5 0 2.5H4.52c3.8 3.33 5.62 5.07 5.48 5.21-.26.25-1.93 1.5-2.18 1.26L.19 8.44a.62.62 0 0 1 0-.89L7.82.02c.25-.25 1.15 1.9.9 2.14z",
}

export default function Carousel({ assetFolder, loopVideos }) {
  let flick = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [slidesLength, setSlidesLength] = useState(0)
  const assets = useStaticQuery(query)
  const images = assets.allFile.edges.filter(
    asset => asset.node.relativeDirectory === `project-images/${assetFolder}`
  )
  const videos = assets.allFile.edges.filter(
    asset => asset.node.relativeDirectory === `project-videos/${assetFolder}`
  )
  const onexVideos = videos.filter(video => video.node.name.includes("1x"))
  const twoxVideos = videos.filter(video => video.node.name.includes("2x"))
  const threexVideos = videos.filter(video => video.node.name.includes("3x"))
  const [correctResVideos, setCorrectResVideos] = useState(onexVideos)

  useEffect(() => {
    if (window.devicePixelRatio > 2) {
      setCorrectResVideos(threexVideos)
    } else if (window.devicePixelRatio > 1) {
      setCorrectResVideos(twoxVideos)
    }

    const handlechange = () => {
      setSelectedIndex(flick.selectedIndex)
      setSlidesLength(flick.cells.length)
    }
    if (flick.on) {
      flick.on("change", handlechange)
      return () => flick.off("change", handlechange)
    }
  }, [flick])

  return (
    <CarouselSection multiImage={images.length !== 1}>
      {images.length === 1 ? (
        <ImageContainer bgIndex={3}>
          <Img fluid={images[0].node.childImageSharp.fluid} loading="eager" />
        </ImageContainer>
      ) : (
        <FlickityElement
          options={flickityOptions}
          flickityRef={c => (flick = c)}
          hidePreviousButton={selectedIndex === 0}
          hideNextButton={
            selectedIndex === slidesLength - 1 && selectedIndex !== 0
          }
          static
        >
          {correctResVideos.map((video, index) => {
            return (
              <ImageContainer key={`video-${index}`} bgIndex={index + 3}>
                <Video src={video.node.publicURL} loop={loopVideos} />
              </ImageContainer>
            )
          })}
          {images.map((image, index) => {
            return (
              <ImageContainer key={`image-${index}`} bgIndex={index + 1}>
                <Img fluid={image.node.childImageSharp.fluid} loading="eager" />
              </ImageContainer>
            )
          })}
        </FlickityElement>
      )}
    </CarouselSection>
  )
}

const query = graphql`
  query {
    allFile(sort: { fields: childImageSharp___fluid___originalName }) {
      edges {
        node {
          name
          publicURL
          childImageSharp {
            fluid(maxWidth: 900) {
              ...GatsbyImageSharpFluid
            }
          }
          relativeDirectory
        }
      }
    }
  }
`
