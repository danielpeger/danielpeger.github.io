import React, { useState, useEffect } from "react"
import styled from "styled-components"
import media from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

const IntroContainer = styled(Section)`
  min-height: calc(2 * var(--8xl));
  height: 85vh;
  box-sizing: border-box;
  place-items: end;

  ${media.smallDown`
    height: calc(
      ${props => props.windowHeight}px - 2 * ((2 * var(--xl)) + var(--m))
    );
    padding: var(--5xl) 0;
  `}

  ${media.smallUp`
    height: calc(
      ${props => props.windowHeight}px - 2 * ((2 * var(--3xl)) + var(--m))
    );
    padding: var(--10xl) 0;
  `}
`

const H1 = styled.div`
  font-weight: 400;
  width: 100%;

  ${media.smallDown`
    font-variation-settings: "wght" var(--regular), "wdth" var(--wide);
    line-height: var(--xxl);
    font-size: var(--l);
  `}
  ${media.mediumUp`
    font-variation-settings: "wght" calc(var(--regular) + 50), "wdth" var(--wide);
    font-size: var(--xl);
    line-height: var(--3xl);
  `}
`

function useWindowHeight() {
  const [windowHeight, setWindowHeight] = useState(0)

  useEffect(() => {
    setWindowHeight(window.innerHeight)
    const handleOrientationchange = () => setWindowHeight(window.innerHeight)
    window.addEventListener("orientationchange", handleOrientationchange)
    return () => {
      window.removeEventListener("orientationchange", handleOrientationchange)
    }
  }, [windowHeight, setWindowHeight])

  return windowHeight
}

export default function Intro({ children }) {
  return (
    <IntroContainer windowHeight={useWindowHeight()}>
      <main>
        {children ? (
          children
        ) : (
          <H1>
            <strong>Hello friend!</strong> I'm Dani, a{" "}
            <Mark background={"/highlight/intro.svg"}>
              product designer and developer
            </Mark>{" "}
            from Budapest, currently working on{" "}
            <a href="https://kinja.com/">kinja</a>, previously{" "}
            <a href="https://index.hu/">index.hu</a> and{" "}
            <a href="https://battlejungle.com/">battlejungle</a>.
          </H1>
        )}
      </main>
    </IntroContainer>
  )
}
