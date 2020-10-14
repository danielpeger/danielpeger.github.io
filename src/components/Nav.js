import React from "react"
import styled, { css } from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import Section from "./Section"
import ArrowLeft from "../../static/icon/arrowLeft.svg"

const NavElement = styled(Section)`
  ${props =>
    props.project
      ? css`
          ${media.smallDown`
      margin-bottom: var(--6xl);
    `}
          ${media.mediumUp`
      margin-bottom: var(--5xl);
    `}
        `
      : css`
          ${media.xSmallOnly`
      margin-top: var(--xl);
      margin-bottom: var(--xl);
    `}
          ${media.smallUp`
      margin-top: var(--5xl);
      margin-bottom: var(--xl);
    `}
        `}
`

const H4 = styled.h4`
  display: flex;
  width: 100%;
  justify-content: space-between;
  margin: 0;
  font-variation-settings: "wght" calc(var(--regular) + 100),
    "wdth" var(--narrow);

  ${media.mediumDown`
    grid-column: 1 / -1;
  `}
  ${media.largeUp`
    grid-column: 2 / -2;
  `}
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

export default function Nav({ prev, next, className }) {
  return (
    <NavElement className={className} project={prev || next}>
      <H4>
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
      </H4>
    </NavElement>
  )
}
