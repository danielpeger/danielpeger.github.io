import React from "react"
import styled, { css } from "styled-components"
import media, { breakpoints } from "../utils/media"

const Section = styled.section`
  display: grid;

  ${media.xSmallOnly`
    grid-template-columns: repeat(4, 1fr);
    margin: 0 var(--m) 0 var(--m);
    grid-column-gap: var(--s);
  `}
  ${media.smallOnly`
    grid-template-columns: repeat(6, 1fr);
    margin: 0 var(--l) 0 var(--l);
  `}
  ${media.smallUp`
    grid-column-gap: var(--m);
  `}
  ${media.mediumOnly`
    grid-template-columns: repeat(8, 1fr);
    margin: 0 var(--l) 0 var(--l);
  `}
  ${media.largeUp`
    grid-template-columns: repeat(12, 1fr);
    margin: 0 auto 0 auto;
  `}
  ${media.largeOnly`
    max-width: calc(${breakpoints.largeMin}px - (2 * var(--l)));
  `}
  ${media.xLargeOnly`
    max-width: calc(1400px - (2 * var(--l)));
  `}
`

export default Section