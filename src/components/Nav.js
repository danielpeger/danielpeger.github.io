import React from "react"
import styled, { css } from "styled-components"
import media from "../utils/media"
import { Link } from "gatsby"
import Section from "./Section"
import ArrowLeft from "../../static/icon/arrowLeft.svg"

const NavElement = styled(Section)`
  ${media.smallDown`
    &:not(:last-child) {
      margin-top: var(--3xl);
      margin-bottom: var(--xl);
    }

    &:last-child {
      margin-top: 0;
      margin-bottom: var(--5xl);
    }  
  `}

  ${media.mediumUp`
    margin-top: var(--5xl);

    &:not(:last-child) {
      margin-bottom: var(--3xl);
    }

    &:last-child {
      margin-bottom: var(--5xl);
    }
  `}
`

const Container = styled.div`
  display: flex;
  width: 100%;
  justify-content: space-between;

  ${media.mediumDown`
    grid-column: 1 / -1;
  `}

  ${media.largeUp`
    grid-column: 2 / -2;
  `}
`

const NavLink = styled(Link)`
  user-select: none;
  text-decoration: none;
  line-height: var(--xl);
  font-size: var(--m);

  &:not(:last-of-type) {
    ${media.smallDown`
      margin-right: var(--s);
    `}

    ${media.mediumUp`
      margin-right: var(--xl);
    `}
  }
`

const StyledArrowRight = styled(ArrowLeft)`
  margin-left: var(--4xs);
  transform: rotate(180deg) scale(0.8);
`

const StyledArrowLeft = styled(ArrowLeft)`
  margin-right: var(--4xs);
  transform: scale(0.8);
`

const Text = styled.span`
  ${media.smallDown`
    display: none;
  `}
`;

export default function Nav({ prev, next, className }) {
  return (
    <NavElement className={className}>
      <Container>
        <h4 css="margin:0 !important;">
          <NavLink to="/">Daniel Péger</NavLink>
        </h4>
        <h4 css="margin:0 !important;">
          <NavLink to={prev} disabled={!prev}>
            <StyledArrowLeft />
            <Text>Prev project</Text>
          </NavLink>
          <NavLink to={next} disabled={!next}>
            <Text>Next project</Text>
            <StyledArrowRight />
          </NavLink>
        </h4>
      </Container>
    </NavElement>
  )
}
