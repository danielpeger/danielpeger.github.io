import React, { useRef, useState, useEffect } from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled, { css } from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import Video from "../components/video"
import ArrowLeft from "../../static/icon/arrowLeft.svg"

const CarouselSection = styled.section`
  position: relative;

  ${media.xSmallOnly`
    margin-bottom: var(--s);
  `}
  ${media.smallUp`
    margin-bottom: var(--l);
  `}

  ${props =>
    props.multiImage &&
    css`
      ${media.xSmallOnly`
        width: 100vw;
        margin-left: calc(-1 * var(--m));
      `}
      ${media.smallOnly`
        width: 100vw;
        margin-left: calc(-1 * var(--4xl));
      `}
    `}
`

const ImageContainer = styled.div`
  scroll-snap-align: center;
  scroll-snap-stop: always;
  flex-grow: 0;
  flex-shrink: 0;
  mask-image: url(${props => `/imageMask${props.bgIndex}.png`});
  mask-size: 100% 100%;
  margin-right: var(--8xs);
`

const CarouselElement = styled.div`
  overflow-x: scroll;
  -webkit-overflow-scrolling: touch;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  display: flex;
  tap-highlight-color: transparent;
  user-select: none;
  cursor: ew-resize;

  &::-webkit-scrollbar {
    display: none;
  }

  :focus {
    outline: none;
  }

  ${ImageContainer} {
    ${media.xSmallOnly`
      flex-basis: calc(100% - (2 * var(--m)));
      &:first-child {
        padding-left: var(--m);
      }
      &:last-child {
        padding-right: var(--m);
      }
    `}
    ${media.smallOnly`
      flex-basis: calc(100% - (2 * var(--4xl)));
      &:first-child {
        padding-left: var(--4xl);
      }
      &:last-child {
        padding-right: var(--4xl);
      }
    `}
    ${media.mediumUp`
      flex-basis: 100%;
    `}
  }
`

const ControlButton = styled.a`
  position: absolute;
  top: 50%;
  cursor: pointer;

  &:hover svg{
    fill: var(--darkgray);
  }

  &:active svg{
    fill: var(--gray);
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
`

const PreviousButton = styled(ControlButton)`
  transform: translate(-100%, -50%);
  left: 0;
  display: ${props => (props.hide ? "none" : "block")};
`

const NextButton = styled(ControlButton)`
  transform: translate(100%, -50%);
  right: 0;
  display: ${props => (props.hide ? "none" : "block")};

  svg {
    transform: rotate(180deg);
  }
`

export default function Carousel({ assetFolder, loopVideos, color }) {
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
  const slidesLength = images.length + onexVideos.length
  const [currentSlide, setCurrentSlide] = useState(0)
  const carousel = useRef(null)

  useEffect(() => {
    if (window.devicePixelRatio > 2) {
      setCorrectResVideos(threexVideos)
    } else if (window.devicePixelRatio > 1) {
      setCorrectResVideos(twoxVideos)
    }

    function debounce(func, ms) {
      let timeout
      return () => {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
          timeout = null
          func()
        }, ms)
      }
    }
    if (carousel.current !== null && carousel.current.scrollLeft !== null) {
      function handleScroll() {
        debounce(() => {
          setCurrentSlide(
            Math.round(
              carousel.current.scrollLeft /
                (carousel.current.scrollWidth / slidesLength)
            )
          )
        }, 100)
      }
      function handleWindowResize() {
        debounce(() => {
          carousel.current.scrollTo({
            left: Math.round(
              currentSlide * (carousel.current.scrollWidth / slidesLength)
            ),
          })
        }, 100)
      }

      carousel.current.addEventListener("scroll", handleScroll)
      window.addEventListener("resize", handleWindowResize)

      return function cleanup() {
        carousel.current.removeEventListener("scroll", handleScroll)
        window.removeEventListener("resize", handleWindowResize)
      }
    }
  }, [setCurrentSlide])

  function scrollToNextSlide() {
    carousel.current.scrollTo({
      left: Math.round(
        (currentSlide + 1) * (carousel.current.scrollWidth / slidesLength)
      ),
      behavior: "smooth",
    })
    currentSlide !== slidesLength - 1 && setCurrentSlide(currentSlide + 1)
  }

  function scrollToPreviousSlide() {
    carousel.current.scrollTo({
      left: Math.round(
        (currentSlide - 1) * (carousel.current.scrollWidth / slidesLength)
      ),
      behavior: "smooth",
    })
    currentSlide !== 0 && setCurrentSlide(currentSlide - 1)
  }

  return (
    <CarouselSection multiImage={images.length !== 1}>
      {images.length === 1 ? (
        <ImageContainer bgIndex={3}>
          <Img fluid={images[0].node.childImageSharp.fluid} loading="eager" />
        </ImageContainer>
      ) : (
        <CarouselElement ref={carousel}>
          {correctResVideos.map((video, index) => {
            return (
              <ImageContainer key={`video-${index}`} bgIndex={index + 3}>
                <Video
                  src={video.node.publicURL}
                  loop={loopVideos}
                  bgColor={color}
                />
              </ImageContainer>
            )
          })}
          {images.map((image, index) => {
            return (
              <ImageContainer key={`image-${index}`} bgIndex={index + 1}>
                <Img
                  fluid={image.node.childImageSharp.fluid}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </ImageContainer>
            )
          })}
        </CarouselElement>
      )}
      <PreviousButton
        tabIndex="0"
        onClick={scrollToPreviousSlide}
        hide={currentSlide === 0}
      >
        <ArrowLeft />
      </PreviousButton>
      <NextButton
        tabIndex="0"
        onClick={scrollToNextSlide}
        hide={currentSlide === slidesLength - 1}
      >
        <ArrowLeft />
      </NextButton>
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
              ...GatsbyImageSharpFluid_withWebp
            }
          }
          relativeDirectory
        }
      }
    }
  }
`
