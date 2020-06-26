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
    height: calc(100vh - var(--7xl) - var(--xxl));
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
  font-size: var(--5xl);
  line-height: calc(var(--7xl) * ${Math.pow(0.98, 12)});
  margin: 0;
  font-variation-settings: "wght" var(--extrabold), "wdth" var(--wide);
`

const IntoParagraph = styled.p`
  margin: 0;
  font-size: var(--xxl);
  line-height: calc(var(--5xl) * ${Math.pow(0.98, 12)});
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
          a{" "}
          <Mark background={"/highlight/intro.svg"}>
            product designer and developer
          </Mark>{" "}
          from Budapest, working on improving human lives through software.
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
