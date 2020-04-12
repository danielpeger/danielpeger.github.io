import styled, { css } from "styled-components"
import media, { breakpoints } from "../utils/media"

const Section = styled.section`
  display: grid;

  ${media.xSmallOnly`
    grid-template-columns: repeat(4, 1fr);
    margin-right: var(--m);
    margin-left: var(--m);
    grid-column-gap: var(--xxs);
  `}
  ${media.smallOnly`
    grid-template-columns: repeat(8, 1fr);
    margin-right: var(--4xl);
    margin-left: var(--4xl);
    grid-column-gap: var(--xs);
  `}
  ${media.mediumUp`
    grid-column-gap: var(--m);
  `}
  ${media.mediumOnly`
    grid-template-columns: repeat(10, 1fr);
    margin-right: var(--3xl);
    margin-left: var(--3xl);
  `}
  ${media.largeUp`
    grid-template-columns: repeat(12, 1fr);
    margin-right: auto;
    margin-left: auto;
  `}
  ${media.largeOnly`
    max-width: calc(${breakpoints.largeMin}px - (2 * var(--xxl)));
  `}
  ${media.xLargeOnly`
    max-width: calc(${breakpoints.largeMin + 100}px - (2 * var(--l)));
  `}

  > main {
    ${media.xSmallOnly`
		  grid-column: 1 / -1;
      &:not(:last-child) {
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--7xl)")};
      }
    `}
    ${media.smallOnly`
      grid-column: 1 / 9;
      &:not(:last-child) {
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--9xl)")};
      }
    `}
    ${media.mediumOnly`
      grid-column: 1 / 9;
      margin-right: var(--6xl);
    `}
    ${media.largeUp`
      grid-column: 1 / 9;
    `}
  }

  > aside {
    ${media.largeUp`
      grid-column: 10 / 13;
    `}
    ${media.mediumOnly`
      grid-column: 9 / 11;
    `}
    ${media.smallDown`
      grid-column: 1 / -1;
    `}

    > section:not(:last-child) {
      ${media.mediumUp`
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--7xl)")};
      `}
      ${media.smallDown`
        margin-bottom: ${props => (props.project ? "var(--l)" : "var(--7xl)")};
      `}
    }

    ul {
      list-style-type: none;
      margin: 0;
      padding: 0;
    }
  }
`

export const SectionWithMarginBottom = styled(Section)`
  ${media.xSmallOnly`
    margin-bottom: var(--7xl);
  `}
  ${media.smallUp`
    margin-bottom: var(--10xl);
  `}
`

export default Section
