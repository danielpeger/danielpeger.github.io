import React from "react"
import styled from "styled-components"
import Img from "gatsby-image"
import { useStaticQuery, graphql } from "gatsby"
import media, { breakpoints } from "../utils/media"
import Section from "../components/Section"
import Mark from "../components/Mark"

export const IntroContainer = styled(Section)`
  box-sizing: border-box;
  min-height: calc(var(--4xl) * 5);
  place-items: end;
  place-content: center;

  ${media.smallDown`
    margin-top: var(--5xl);
    margin-bottom: var(--5xl);
  `}
  ${media.mediumUp`
    height: calc(100vh - var(--6xl));
  `}
`

const DesktopHeadshot = styled(Img)`
  width: 100%;

  ${media.xSmallOnly`
    grid-column: 1 / 3;
    margin-bottom: var(--3xs);
  `}
  ${media.smallOnly`
    grid-column: 1 / 3;
    margin-bottom: var(--s);
  `}
  ${media.mediumUp`
    grid-column: 1 / 5;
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
    border-radius: var(--xxs) 0 0 0;
    padding: var(--m) var(--l) 0 var(--l);
  `}
  ${media.largeUp`
    grid-column: 4 / 12;
    grid-row: 1;
    z-index: 2;
    background: var(--white);
    border-radius: var(--xs) 0 0 0;
    padding: var(--xl) var(--xxl) 0 var(--xxl);
  `}
`

const IntoHeading = styled.h1`
  ${media.xSmallOnly`
    font-size: var(--3xl);
    line-height: calc(var(--4xl) * 1.18);
  `}
  ${media.smallUp`
    font-size: calc(var(--4xl) * 1.18);
    line-height: calc(var(--5xl) * 1.18);
  `}
  ${media.mediumOnly`
    font-size: calc(var(--4xl) * 1.07);
    line-height: calc(var(--5xl) * 1.07);
  `}
  
  margin: 0;
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
  white-space: nowrap;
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
    line-height: calc(var(--3xl) * 1.07);
  `}
`

export default function Intro() {
  const headshots = useStaticQuery(query)
  const headshotMobile = headshots.allFile.edges.find(
    headshot => headshot.node.name === "mobile"
  )
  const headshotDesktop = headshots.allFile.edges.find(
    headshot => headshot.node.name === "desktop"
  )
  return (
    <IntroContainer>
      <DesktopHeadshot fluid={headshotDesktop.node.childImageSharp.fluid} />
      <IntroText>
        <IntoHeading>Hello friend, I'm Dani</IntoHeading>
        <IntoParagraph>
          a
          <Mark background={"/highlight/intro.svg"}>
            {" "}
            product designer and develope
          </Mark>
          r driven by the vision of software improving human lives.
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
