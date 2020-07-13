import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import Section from "./Section"
import ArrowLeft from "../../static/icon/arrowLeft.svg"

const NavElement = styled(Section)`
  ${media.xSmallOnly`
    margin-top: var(--xl);
    margin-bottom: var(--xl);
  `}

  ${media.smallUp`
    margin-top: var(--4xl);
    margin-bottom: var(--xxl);
  `}
`

const H3 = styled.h3`
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  margin: 0;
  font-variation-settings: "wght" calc(var(--regular) + 50),
    "wdth" var(--narrow);
`

const NavLink = styled(Link)`
  text-decoration: none;
`

const ArrowRight = styled(ArrowLeft)`
  margin-left: var(--4xs);
  transform: rotate(180deg) scale(0.8);
`

const StyledArrowLeft = styled(ArrowLeft)`
  margin-right: var(--4xs);
  transform: scale(0.8);
`

export default function Nav({ prev, next }) {
  return (
    <NavElement>
      <H3>
        {prev || next ? (
          <>
            <NavLink to={prev} disabled={!prev}>
              <StyledArrowLeft />
              Previous project
            </NavLink>
            <NavLink to={next} disabled={!next}>
              Next project
              <ArrowRight />
            </NavLink>
          </>
        ) : (
          <NavLink to="/">Daniel Péger</NavLink>
        )}
      </H3>
    </NavElement>
  )
}
