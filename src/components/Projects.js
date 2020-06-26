import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import { Link, useStaticQuery, graphql } from "gatsby"
import Section from "./Section"
import Kinja from "../assets/project-icons/kinja.svg"
import CCBP from "../assets/project-icons/ccbp.svg"
import Onion from "../assets/project-icons/onion.svg"
import IndexMobile from "../assets/project-icons/indexMobile.svg"
import KinjaMobile from "../assets/project-icons/kinjaMobile.svg"
import CCBPMobile from "../assets/project-icons/ccbpMobile.svg"
import OnionMobile from "../assets/project-icons/onionMobile.svg"

const ProjectsSection = styled(Section)`
  ${media.xSmallOnly`
    margin-bottom: var(--5xl);
  `}
  ${media.smallUp`
    margin-bottom: var(--7xl);
  `}
`

const IconImg = styled(Img)``

const List = styled.div`
  ${media.smallDown`
    display: contents;
  `}
  ${media.mediumOnly`
    display: flex;
    grid-column: span 7;
  `}
  ${media.largeUp`
    display: contents;
  `}
`

const Heading = styled.h2`
  grid-column: 1 / -1;
  ${media.smallUp`
    margin-bottom: var(--s) !important;
  `}
  ${media.xSmallOnly`
    margin-bottom: var(--l) !important;
  `}
`

const Card = styled(Link)`
  text-decoration: none;

  ${media.mediumOnly`
    flex: 100%;
    &:not(:last-child) {
      margin-right: var(--xs);
    }
	`}

  ${media.smallUp`
    grid-column: span 2;
	`}

  ${media.xSmallOnly`
    display: flex;
    align-items: center;
    grid-column: 1 / -1;
    &:not(:last-child) {
      padding-bottom: var(--xxs);
      border-bottom: 1px solid var(--lightgray);
      margin-bottom: var(--xxs);
    }

    svg {
      width: var(--3xl) !important;
      margin-right: var(--xxs);
    }
	`}

  h3 {
    display: block;
    text-transform: none;

    ${media.smallUp`
      font-variation-settings: "wght" var(--regular), "wdth" var(--narrow);
      margin-top: var(--4xs);
      margin-bottom: 0;
      letter-spacing: 0.3px;
    `}
    ${media.xSmallOnly`
      line-height: var(--xl);
      font-size: var(--m);
      font-variation-settings: "wght" calc(var(--regular) + 50), "wdth" var(--wide);
      margin: 0;
      display: flex;
      align-items: center;
      letter-spacing: 0;
    `}
  }

  svg,
  ${IconImg} {
    width: 100%;
    height: auto;

    &.mobile {
      ${media.smallUp`
        display: none;
      `}
      ${media.xSmallOnly`
        display: block;
      `}
    }
    &:not(.mobile) {
      ${media.smallUp`
        display: block;
      `}
      ${media.xSmallOnly`
        display: none;
      `}
    }
  }

  &:hover {
    svg,
    ${IconImg} {
      filter: brightness(103%);
    }
  }

  &:active {
    svg,
    ${IconImg} {
      filter: brightness(97%);
    }
  }
`

export default function Projects() {
  const projectIcons = useStaticQuery(query)
  const indexIcon = projectIcons.allFile.edges.find(
    projectIcon => projectIcon.node.name === "index"
  )
  const ccbpIcon = projectIcons.allFile.edges.find(
    projectIcon => projectIcon.node.name === "ccbp"
  )
  return (
    <ProjectsSection>
      <Heading>Projects I'm Most Proud Of</Heading>
      <List>
        <Card to="/onion">
          <Onion />
          <OnionMobile className="mobile" />
          <h3>Making Kinja Front Pages Modular</h3>
        </Card>
        <Card to="/kinja">
          <Kinja />
          <KinjaMobile className="mobile" />
          <h3>Shaping Kinja’s Product Language</h3>
        </Card>
        <Card to="/indexhu">
          <IconImg fluid={indexIcon.node.childImageSharp.fluid} />
          <IndexMobile className="mobile" />
          <h3>Refreshing Index for iOS</h3>
        </Card>
        <Card to="/ccbp">
          <IconImg fluid={ccbpIcon.node.childImageSharp.fluid} />
          <CCBPMobile className="mobile" />
          <h3>Organizing Creative Code Budapest</h3>
        </Card>
      </List>
    </ProjectsSection>
  )
}

const query = graphql`
  query {
    allFile(filter: { relativePath: { regex: "/project-icons/" } }) {
      edges {
        node {
          name
          childImageSharp {
            fluid(maxWidth: 210) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
        }
      }
    }
  }
`
