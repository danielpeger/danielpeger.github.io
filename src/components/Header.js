import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import Section from "../components/Section"

const HeaderElement = styled(Section)`
  ${media.xSmallOnly`
    margin-top: var(--xl);
    margin-bottom: var(--xl);
  `}

  ${media.smallOnly`
    margin-top: var(--4xl);
    margin-bottom: var(--xxl);
  `}

  ${media.mediumOnly`
    margin-top: var(--4xl);
    margin-bottom: var(--xxl);
  `}

  ${media.largeUp`
    margin-top: var(--3xl);
    margin-bottom: var(--3xl);
  `}
`

const H3 = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  font-variation-settings: "wght" calc(var(--regular) + 50),
    "wdth" var(--narrow);
  line-height: var(--xl);
  font-size: var(--m);
  text-transform: uppercase;
  letter-spacing: 0.1px;
`

const HeaderLink = styled(Link)`
  text-decoration: none;
`

export default function Header() {
  return (
    <HeaderElement>
      <H3>
        <HeaderLink to="/">Daniel Péger</HeaderLink>
        <span>✣</span>
      </H3>
    </HeaderElement>
  )
}
