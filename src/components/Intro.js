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

  ${media.xSmallOnly`
    height: 66vh;
  `}

  ${media.smallDown`
    place-content: center;
  `}

  ${media.smallUp`
    height: calc(100vh - (2 * (var(--4xl) + var(--l))));
  `}

  ${media.mediumUp`
    place-items: center start;
  `}
`

const DesktopHeadshot = styled(Img)`
  ${media.xSmallOnly`
    display:none;
  `}
  ${media.smallOnly`
    grid-column: 1 / 3;
    width: 100%;
    margin-bottom: var(--s);
  `}
  ${media.mediumUp`

  `}
  ${media.mediumOnly`
    grid-column: 1 / 3;
    width: 100%;
  `}
  ${media.largeUp`
    grid-column: 1 / 5;
    width: 100%;
    grid-row: 1;
  `}
`
const IntroText = styled.div`
  ${media.xSmallOnly`
    grid-column: 1 / -1;
  `}
  ${media.smallOnly`
    grid-column: 1 / 8;
  `}
  ${media.mediumOnly`
    grid-column: 3 / 10;
    margin-left: var(--s);
  `}
  ${media.largeUp`
    grid-column: 4 / 12;
    margin-left: var(--s);
    grid-row: 1;
    z-index: 2;
    background: var(--white);
    border-radius: var(--s);
    padding: var(--xl) var(--xxl) var(--xxl) var(--xxl);
  `}
`

const IntoHeading = styled.h1`
  ${media.xSmallOnly`
    font-size: var(--3xl);
  `}
  ${media.smallUp`
    font-size: calc(var(--4xl) * 1.18);
  `}
  line-height: calc(var(--5xl) * 1.18);
  margin: 0;
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
  white-space: nowrap;
`

const IntoParagraph = styled.p`
  margin: 0;
  font-size: calc(var(--xl) * 1.1);
  line-height: calc(var(--3xl) * 1.1);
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
        <IntoHeading>Hello friend! I'm Dani,</IntoHeading>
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
