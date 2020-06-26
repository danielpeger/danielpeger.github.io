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
  place-items: center start;

  ${media.xSmallOnly`
    height: 66vh;
  `}
  ${media.smallUp`
    height: calc(100vh - (2 * (var(--5xl) + var(--l))));
  `}
`

const DesktopHeadshot = styled(Img)`
  grid-column: 1 / 4;
  width: 90%;
`
const IntroText = styled.div`
  grid-column: 4 / 11;
`

const IntoHeading = styled.h1`
  font-size: var(--4xl);
  line-height: calc(var(--6xl) * 0.82);
  margin: 0;
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
`

const IntoParagraph = styled.p`
  margin: 0;
  font-size: calc(var(--xl) * 0.95);
  line-height: calc(var(--4xl) * 0.78);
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
          r from Budapest, striving to improve human lives through technology.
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
