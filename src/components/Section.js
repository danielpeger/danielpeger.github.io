import styled from "styled-components"
import media, { breakpoints } from "../utils/media"

const Section = styled.section`
  display: grid;
  grid-auto-flow: dense;
  place-items: start;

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
  ${media.mediumOnly`
    grid-template-columns: repeat(10, 1fr);
    margin-right: var(--6xl);
    margin-left: var(--6xl);
    grid-column-gap: var(--xs);
  `}
  ${media.largeUp`
    grid-template-columns: repeat(12, 1fr);
    margin-right: auto;
    margin-left: auto;
    grid-column-gap: var(--xs);
  `}
  ${media.largeOnly`
    max-width: ${breakpoints.largeMin}px;
  `}
  ${media.xlargeUp`
    max-width: calc(${breakpoints.xlargeMin}px - (2 * var(--5xl)));
  `}

  > main {
    ${media.xSmallOnly`
		  grid-column: 1 / -1;
      &:not(:last-child) {
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--5xl)")};
      }
    `}
    ${media.smallOnly`
      grid-column: 1 / 9;
      &:not(:last-child) {
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--6xl)")};
      }
    `}
    ${media.mediumOnly`
      grid-column: 1 / 8;
    `}
    ${media.largeUp`
      grid-column: 2 / 10;
    `}
  }

  > aside {
    ${media.largeUp`
      grid-column: 10 / 13;
      margin-left: var(--5xl);
    `}
    ${media.mediumOnly`
      grid-column: 8 / -1;
      margin-left: var(--5xl);
    `}
    ${media.smallDown`
      grid-column: 1 / -1;
    `}

    > section:not(:last-child) {
      ${media.smallDown`
        margin-bottom: ${props => (props.project ? "var(--s)" : "var(--4xl)")};
      `}
      ${media.mediumUp`
        margin-bottom: ${props => (props.project ? "var(--xl)" : "var(--5xl)")};
      `}
    }

    ul {
      list-style-type: none;
      margin: 0;
      padding: 0;
    }

    h4 {
      margin-top: 0;
    }
  }
`

export default Section
