import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import { SectionWithMarginBottom } from "./Section"
import Index from "../../static/project/index.svg"
import Kinja from "../../static/project/kinja.svg"
import CCBP from "../../static/project/ccbp.svg"
import Onion from "../../static/project/onion.svg"
import IndexMobile from "../../static/project/indexMobile.svg"
import KinjaMobile from "../../static/project/kinjaMobile.svg"
import CCBPMobile from "../../static/project/ccbpMobile.svg"
import OnionMobile from "../../static/project/onionMobile.svg"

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
  ${media.xSmallOnly`
    margin-bottom: var(--xl) !important;
  `}
`

const Card = styled(Link)`
  text-decoration: none;

  ${media.mediumOnly`
    &:not(:last-child) {
      margin-right: var(--s);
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
      width: var(--4xl) !important;
      margin-right: var(--3xs);
    }
	`}

  h3 {
    display: block;
    text-transform: none;

    ${media.smallUp`
      font-variation-settings: "wght" calc(var(--regular) + 50), "wdth" var(--narrow);
      margin-top: var(--4xs);
      margin-bottom: 0;
      letter-spacing: 0.2px;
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

  svg {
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

  &:hover svg {
    filter: brightness(103%);
  }

  &:active svg {
    filter: brightness(106%);
  }
`

export default function Projects() {
  return (
    <SectionWithMarginBottom>
      <Heading>Projects</Heading>
      <List>
        <Card to="/onion">
          <Onion />
          <OnionMobile className="mobile" />
          <h3>The Onion Frontpage</h3>
        </Card>
        <Card to="/kinja">
          <Kinja />
          <KinjaMobile className="mobile" />
          <h3>Kinja Design System</h3>
        </Card>
        <Card to="/indexhu">
          <Index />
          <IndexMobile className="mobile" />
          <h3>Index for iOS</h3>
        </Card>
        <Card to="/ccbp">
          <CCBP />
          <CCBPMobile className="mobile" />
          <h3>Creative Code Budapest</h3>
        </Card>
      </List>
    </SectionWithMarginBottom>
  )
}
