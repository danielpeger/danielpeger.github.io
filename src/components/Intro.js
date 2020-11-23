import React from "react"
import styled from "styled-components"
import Img from "gatsby-image"
import media, { breakpoints } from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"
import useAsset from "../utils/useAsset"

export const IntroContainer = styled(Section)`
  box-sizing: border-box;
  place-items: end;
  place-content: center;

  ${media.xSmallOnly`
    margin-top: 38vh;
    margin-bottom: var(--5xl);
  `}
  ${media.smallUp`
    min-height: calc(var(--4xl) * 5);
    height: calc(100vh - var(--6xl) - var(--xl));
  `}
`

const DesktopHeadshot = styled(Img)`
  width: 100%;

  ${media.xSmallOnly`
    display: none;
  `}
  ${media.smallOnly`
    grid-column: 1 / 4;
    margin-bottom: var(--s);
  `}
  ${media.mediumOnly`
    grid-column: 1 / 5;
    grid-row: 1;
  `}
  ${media.largeOnly`
    grid-column: 2 / 6;
    grid-row: 1;
  `}
  ${media.xlargeUp`
    grid-column: 2 / 6;
    grid-row: 1;
  `}
`
const IntroText = styled.div`
  ${media.smallDown`
    grid-column: 1 / -1;
  `}

  ${media.mediumOnly`
    grid-column: 4 / -1;
    grid-row: 1;
    z-index: 2;
    background: var(--white);
    border-radius: var(--s) 0 0 0;
    padding: var(--m) var(--l) 0 var(--l);
  `}

  ${media.largeUp`
    grid-column: 5 / 11;
    grid-row: 1;
    z-index: 2;
    background: url('introBackground.svg');
    background-repeat: no-repeat;
    background-size: 100%;
    background-position: top;
    padding: var(--xl) var(--xl) 0 var(--xl);
  `}
`

const IntoHeading = styled.h1`
  ${media.xSmallOnly`
    font-size: calc(var(--3xl) * 1.15);
    line-height: calc(var(--4xl) * 1.1);
    margin: 0 0 var(--xxs) 0;
    font-variation-settings: "wght" 900, "wdth" var(--wide);

    span {
      display: inline-block;
    }
  `}

  ${media.smallUp`
    margin: 0 0 var(--4xs) 0;
    white-space: nowrap;
    line-height: var(--4xl);
  `}
`

const IntoParagraph = styled.p`
  margin: 0;

  ${media.xSmallOnly`
  font-size: calc(var(--xl) / 1.1);
    line-height: var(--xxl);
  `}

  ${media.smallUp`
    font-size: calc(var(--xl) / 1.1);
    line-height: var(--xxl);
  `}
`

export default function Intro() {
  return (
    <IntroContainer>
      <DesktopHeadshot fluid={useAsset("headshot/desktop.png")} />
      <IntroText>
        <IntoHeading>
          <span>Hello friend,</span> <span>I'm Dani</span>
        </IntoHeading>
        <IntoParagraph>
          a
          <Mark background={"/highlight/intro.svg"}>
            {" "}
            designer and develope
          </Mark>
          r striving to improve human lives through software.
        </IntoParagraph>
      </IntroText>
    </IntroContainer>
  )
}
