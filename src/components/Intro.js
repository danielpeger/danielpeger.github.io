import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

export const IntroContainer = styled(Section)`
  box-sizing: border-box;
  min-height: calc(var(--4xl) * 5);
  place-items: center start;

  ${media.xSmallOnly`
    height: 66vh;
  `}

  ${media.smallOnly`
    height: calc(100vh - var(--7xl) - var(--xxl));
  `}

  ${media.mediumOnly`
    height: calc(100vh - var(--7xl) - var(--xxl));
  `}

  ${media.largeUp`
    height: calc(100vh - var(--7xl) - var(--xxl));
  `}
`

const Text = styled.div`
  width: 100%;

  ${media.xSmallOnly`
    font-size: calc(var(--xl) - 1px);
    line-height: calc(var(--3xl) - 2px);
    font-variation-settings: "wght" var(--regular), "wdth" var(--wide);
  `}
  ${media.smallUp`
    font-size: calc(var(--3xl) - 6px);
    line-height: calc(var(--4xl) - 2px);
    letter-spacing: -0.6px;
    font-variation-settings: "wght" var(--regular), "wdth" var(--wide);
  `}

  strong {
    font-variation-settings: "wght" var(--bold), "wdth" var(--wide);
  }
`

export default function Intro({ children }) {
  return (
    <IntroContainer>
      <main>
        <Text>
          {children ? (
            children
          ) : (
            <>
              <strong>Hello friend!</strong> I'm Dani, a{" "}
              <Mark background={"/highlight/intro.svg"}>
                product designer and developer
              </Mark>{" "}
              from Budapest, currently working on{" "}
              <a href="https://kinja.com/">kinja</a>, previously{" "}
              <a href="https://index.hu/">index.hu</a> and{" "}
              <a href="https://battlejungle.com/">battlejungle</a>.
            </>
          )}
        </Text>
      </main>
    </IntroContainer>
  )
}
