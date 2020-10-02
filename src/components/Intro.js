import React from "react"
import styled from "styled-components"
import Img from "gatsby-image"
import { useStaticQuery, graphql } from "gatsby"
import media, { breakpoints } from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

export const IntroContainer = styled(Section)`
  box-sizing: border-box;
  place-items: end;
  place-content: center;

  ${media.xSmallOnly`
    margin-top: 40vh;
    margin-bottom: var(--6xl);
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
    grid-column: 5 / 12;
    grid-row: 1;
    z-index: 2;
    background: var(--white);
    border-radius: var(--l) 0 0 0;
    padding: var(--l) var(--xl) 0 var(--xl);
  `}
`

const IntoHeading = styled.h1`
  ${media.xSmallOnly`
    font-size: calc(var(--4xl) * 1.18);
    line-height: var(--5xl);
    margin-bottom: var(--xxs);
    span {
      display: inline-block;
    }
  `}
  ${media.smallUp`
    font-size: calc(var(--4xl) * 1.18);
    line-height: calc(var(--5xl) * 1.18);
    white-space: nowrap;
  `}
  ${media.mediumOnly`
    font-size: calc(var(--4xl) * 1.07);
    line-height: calc(var(--5xl) * 1.07);
    white-space: nowrap;
  `}
  
  margin: 0;
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);

`

const IntoParagraph = styled.p`
  margin: 0;
  ${media.xSmallOnly`
    font-size: var(--l);
    line-height: var(--xxl);
  `}
  ${media.smallOnly`
    font-size: calc(var(--xl) * 1.04);
    line-height: calc(var(--3xl) * 1.02);
  `}
  ${media.mediumOnly`
    font-size: calc(var(--xl) * 1.04);
    line-height: calc(var(--3xl) * 1.02);
  `}
  ${media.largeUp`
    font-size: calc(var(--xl) * 1.1);
    line-height: calc(var(--3xl) * 1.05);
  `}
`

export default function Intro() {
  const headshots = useStaticQuery(query)
  const headshotDesktop = headshots.allFile.edges.find(
    headshot => headshot.node.name === "desktop"
  )
  return (
    <IntroContainer>
      <DesktopHeadshot fluid={headshotDesktop.node.childImageSharp.fluid} />
      <IntroText>
        <IntoHeading>
          <span>Hello friend,</span> <span>I'm Dani</span>
        </IntoHeading>
        <IntoParagraph>
          a
          <Mark background={"/highlight/intro.svg"}>
            {" "}
            product designer and develope
          </Mark>
          r striving to improve human lives through software.
        </IntoParagraph>
      </IntroText>
    </IntroContainer>
  )
}

const query = graphql`
  query {
    allFile(filter: { relativePath: { regex: "/headshot/" } }) {
      edges {
        node {
          name
          childImageSharp {
            fluid(maxWidth: 350) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
        }
      }
    }
  }
`
