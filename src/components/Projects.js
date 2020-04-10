import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import { SectionWithMarginBottom } from "./Section"
import Index from "../../static/project/index.svg"
import Kinja from "../../static/project/kinja.svg"
import CCBP from "../../static/project/ccbp.svg"
import Onion from "../../static/project/onion.svg"

const Heading = styled.h2`
  grid-column: 1 / -1;
`

const Card = styled(Link)`
  grid-column: span 2;
  text-decoration: none;
  ${media.xSmallOnly`
		&:not(:last-child) {
			margin-bottom: var(--s);
		}
	`}

  h3 {
    display: block;
    margin-top: var(--4xs);
    margin-bottom: 0;
    font-variation-settings: "wght" var(--regular), "wdth" var(--narrow);
    text-transform: none;
    letter-spacing: 0.2px;
  }

  svg {
    width: 100%;
    height: auto;
    display: block;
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
      <Card to="/onion">
        <Onion />
        <h3>The Onion Frontpage</h3>
      </Card>
      <Card to="/kinja">
        <Kinja />
        <h3>Kinja Design System</h3>
      </Card>
      <Card to="/indexhu">
        <Index />
        <h3>Index for iOS</h3>
      </Card>
      <Card to="/ccbp">
        <CCBP />
        <h3>Creative Code Budapest</h3>
      </Card>
    </SectionWithMarginBottom>
  )
}
