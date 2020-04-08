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

  small {
    display: block;
    margin-top: var(--4xs);
    margin-bottom: 0;
    text-transform: uppercase;
    letter-spacing: 0.1px;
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
        <small>The Onion Frontpage</small>
      </Card>
      <Card to="/kinja">
        <Kinja />
        <small>Kinja design system</small>
      </Card>
      <Card to="/indexhu">
        <Index />
        <small>Index for iOS</small>
      </Card>
      <Card to="/ccbp">
        <CCBP />
        <small>Creative Code Budapest</small>
      </Card>
    </SectionWithMarginBottom>
  )
}
