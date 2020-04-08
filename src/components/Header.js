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

  ${media.smallUp`
    margin-top: var(--3xl);
    margin-bottom: var(--3xl);
  `}
`

const H3 = styled.div`
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  line-height: var(--l);
  font-size: var(--s);
  text-transform: uppercase;
  letter-spacing: 0.2px;

  ${media.mediumUp`
    font-variation-settings: "wght" calc(var(--regular) + 50),
    "wdth" var(--narrow);
  `}

  ${media.smallDown`
    line-height: var(--xl);
    font-size: var(--m);
    font-variation-settings: "wght" calc(var(--regular) + 100),
    "wdth" var(--narrow);
  `}
`

const HeaderLink = styled(Link)`
  text-decoration: none;
`

export default function Header() {
  return (
    <HeaderElement>
      <H3>
        <HeaderLink to="/">Dani Péger</HeaderLink>
        <span>✣</span>
      </H3>
    </HeaderElement>
  )
}
