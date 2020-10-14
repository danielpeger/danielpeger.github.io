import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import { Link } from "gatsby"
import Section from "./Section"
import Kds from "../../static/kds/icon.svg"
import Kinjanav from "../../static/kinjanav/icon.svg"
import KinjanavMobile from "../../static/kinjanav/iconMobile.svg"
import IndexhuMobile from "../../static/indexhu/iconMobile.svg"
import KdsMobile from "../../static/kds/iconMobile.svg"
import CCBPMobile from "../../static/ccbp/iconMobile.svg"
import FrontpagesMobile from "../../static/frontpages/iconMobile.svg"
import { useAsset } from "../utils/projectCommon"

const ProjectsSection = styled(Section)`
  place-items: stretch;

  ${media.smallDown`
    margin-bottom: var(--6xl);
  `}
  ${media.mediumUp`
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
    grid-column: span 8;
  `}
  ${media.largeUp`
    display: contents;
  `}
`

const Heading = styled.h3`
  ${media.smallUp`
    margin-bottom: var(--s) !important;
  `}
  ${media.xSmallOnly`
    margin-bottom: var(--l) !important;
  `}
  ${media.mediumDown`
    grid-column: 1 / -1;
  `}
  ${media.largeUp`
    grid-column: 2 / -2;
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
    ${media.largeUp`
      &:first-child {
        grid-column: 2 / 4;
      }
    `}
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
      margin-right: var(--3xs);
    }
	`}

  h4 {
    display: block;
    text-transform: none;

    ${media.smallUp`
      font-variation-settings: "wght" var(--regular), "wdth" var(--narrow);
      margin-top: var(--3xs);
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
      filter: brightness(100%);
    }
  }
`

export default function Projects() {
  return (
    <ProjectsSection>
      <Heading>Projects I'm Most Proud Of</Heading>
      <List>
        <Card to="/kinjanav">
          <Kinjanav />
          <KinjanavMobile className="mobile" />
          <h4>Making Kinja Navigation Coherent</h4>
        </Card>
        <Card to="/kds">
          <Kds />
          <KdsMobile className="mobile" />
          <h4>Shaping Kinja’s Product Language</h4>
        </Card>
        <Card to="/indexhu">
          <IconImg fluid={useAsset("indexhu/icon.png")} />
          <IndexhuMobile className="mobile" />
          <h4>Refreshing Index for iOS</h4>
        </Card>
        <Card to="/ccbp">
          <IconImg fluid={useAsset("ccbp/icon.png")} />
          <CCBPMobile className="mobile" />
          <h4>Organizing Creative Code Budapest</h4>
        </Card>
      </List>
    </ProjectsSection>
  )
}
