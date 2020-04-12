import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

const IntroContainer = styled(Section)`
  box-sizing: border-box;
  min-height: calc(var(--4xl) * 5);
  place-items: center;

  ${media.xSmallOnly`
    height: 61.5vh;
  `}

  ${media.smallOnly`
    height: calc(92vh - (2 * (var(--4xl) + var(--xxl) + var(--l))));
  `}

  ${media.mediumOnly`
    height: calc(92vh - (2 * (var(--4xl) + var(--xxl) + var(--l))));
  `}

  ${media.largeUp`
    height: calc(100vh - (2 * (var(--3xl) + var(--3xl) + var(--l))));
  `}
`

const Text = styled.div`
  width: 100%;

  ${media.xSmallOnly`
    line-height: var(--3xl);
    font-size: var(--xl);
  `}
  ${media.smallUp`
    font-size: var(--xxl);
    line-height: var(--4xl);
  `}
`

export default function Intro({ children }) {
  return (
    <IntroContainer>
      <main>
        {children ? (
          children
        ) : (
          <Text>
            <strong>Hello friend!</strong> I'm Dani, a{" "}
            <Mark background={"/highlight/intro.svg"}>
              product designer and developer
            </Mark>{" "}
            from Budapest, currently working on{" "}
            <a href="https://kinja.com/">kinja</a>, previously{" "}
            <a href="https://index.hu/">index.hu</a> and{" "}
            <a href="https://battlejungle.com/">battlejungle</a>.
          </Text>
        )}
      </main>
    </IntroContainer>
  )
}
