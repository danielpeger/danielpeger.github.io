import React, { useRef, useState, useEffect } from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled, { css } from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import Video from "../components/video"
import ArrowLeft from "../../static/icon/arrowLeft.svg"
import { smoothScroll } from "../utils/smoothScroll"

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
  margin-right: var(--4xs);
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
        margin-left: var(--m);
      }
      &:last-child {
        padding-right: var(--m);
      }
    `}
    ${media.smallOnly`
      flex-basis: calc(100% - (2 * var(--4xl)));
      &:first-child {
        margin-left: var(--4xl);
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
  user-select: none;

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
    padding: var(--3xs);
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

export default function Carousel({ assetFolder, loopVideo, color }) {
  const assets = useStaticQuery(query)
  const images = assets.allFile.edges.filter(
    asset => asset.node.relativeDirectory === `project-images/${assetFolder}`
  )
  const video = assets.allFile.edges.find(
    asset => asset.node.relativeDirectory === `project-videos/${assetFolder}`
  )
  const slidesLength = video ? images.length + 1 : images.length
  const [currentSlide, setCurrentSlide] = useState(0)
  const [supportsSmoothScroll, setSupportsSmoothScroll] = useState(false)
  const carousel = useRef(null)
  const previousButtonRef = useRef(null)
  const nextButtonRef = useRef(null)

  useEffect(() => {
    let currentCarousel = carousel.current
    let timeout

    // test smooth scroll support
    try {
      let div = document.createElement("div")
      div.scrollTo({
        top: 0,
        get behavior() {
          setSupportsSmoothScroll(true)
          return "smooth"
        },
      })
    } catch (err) {}

    function handleScroll() {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        timeout = null
        setCurrentSlide(
          Math.round(
            currentCarousel.scrollLeft /
              (currentCarousel.scrollWidth / slidesLength)
          )
        )
      }, 100)
    }
    function handleWindowResize() {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        timeout = null
        currentCarousel.scrollTo({
          left: Math.round(
            currentSlide * (currentCarousel.scrollWidth / slidesLength)
          ),
        })
      }, 100)
    }

    if (currentCarousel) {
      currentCarousel.addEventListener("scroll", handleScroll)
      window.addEventListener("resize", handleWindowResize)
    }

    return function cleanup() {
      if (currentCarousel) {
        currentCarousel.removeEventListener("scroll", handleScroll)
        window.removeEventListener("resize", handleWindowResize)
      }
    }
  }, [currentSlide, setCurrentSlide, slidesLength, setSupportsSmoothScroll])

  function scrollToNextSlide(event) {
    const targetLeft = Math.round(
      (currentSlide + 1) * (carousel.current.scrollWidth / slidesLength)
    )
    if (supportsSmoothScroll) {
      carousel.current.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      })
    } else {
      smoothScroll(carousel.current, "scrollLeft", targetLeft)
    }
    currentSlide !== slidesLength - 1 && setCurrentSlide(currentSlide + 1)
    if (event.type === "click") {
      nextButtonRef.current.blur()
    }
  }

  function scrollToPreviousSlide(event) {
    const targetLeft = Math.round(
      (currentSlide - 1) * (carousel.current.scrollWidth / slidesLength)
    )
    if (supportsSmoothScroll) {
      carousel.current.scrollTo({
        left: targetLeft,
        behavior: "smooth",
      })
    } else {
      smoothScroll(carousel.current, "scrollLeft", targetLeft)
    }
    currentSlide !== 0 && setCurrentSlide(currentSlide - 1)
    if (event.type === "click") {
      previousButtonRef.current.blur()
    }
  }

  function handleKeyUp(callback, event) {
    if (event.keyCode === 13) {
      callback(event)
    }
  }

  return (
    <CarouselSection multiImage={images.length !== 1}>
      {images.length === 1 ? (
        <ImageContainer bgIndex={3}>
          <Img fluid={images[0].node.childImageSharp.fluid} loading="eager" />
        </ImageContainer>
      ) : (
        <CarouselElement ref={carousel}>
          {video && (
            <ImageContainer bgIndex={5}>
              <Video
                src={video.node.publicURL}
                loop={loopVideo}
                bgColor={color}
              />
            </ImageContainer>
          )}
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
        ref={previousButtonRef}
        tabIndex="0"
        onClick={scrollToPreviousSlide}
        hide={currentSlide === 0}
        onKeyUp={e => handleKeyUp(scrollToPreviousSlide, e)}
      >
        <ArrowLeft />
      </PreviousButton>
      <NextButton
        ref={nextButtonRef}
        tabIndex="0"
        onClick={scrollToNextSlide}
        hide={currentSlide === slidesLength - 1}
        onKeyUp={e => handleKeyUp(scrollToNextSlide, e)}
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
