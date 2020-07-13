import styled from "styled-components"
import media from "../utils/media"
import Section from "./Section"

export const ProjectSection = styled(Section)`
  ${media.mediumUp`
    margin-top: var(--xl);
    margin-bottom: calc(2 * var(--5xl));
  `}
`

export const ProjectMain = styled.main`
  ${media.smallDown`
    margin-bottom: var(--4xl) !important;
  `}
`

export const ProjectAside = styled.aside`
  ${media.xSmallOnly`
    padding: var(--4xl) var(--m) calc(2 * var(--5xl)) var(--m);
    margin-right: calc(-1 * var(--m));
    margin-left: calc(-1 * var(--m));
  `}

  ${media.smallOnly`
    padding: var(--4xl) var(--4xl) calc(2 * var(--5xl)) var(--4xl);;
    margin-right: calc(-1 * var(--4xl));
    margin-left: calc(-1 * var(--4xl));
  `}

  ${media.smallDown`
    background: url('/footerBackground.svg');
    background-repeat: no-repeat;
    background-size: 120%;
    background-position: top center;
  `}

  section {
    ${media.smallDown`
      display: flex;
      align-items: baseline;
    `}
    &:not(:last-child) {
      margin-bottom: var(--xxl);
    }
  }

  h3 {
    font-variation-settings: "wght" var(--bold), "wdth" var(--narrow);

    ${media.smallDown`
      width: 45px;
      margin-right: var(--s);
      margin-bottom: 0;
    `}
    ${media.mediumUp`
      margin-bottom: var(--4xs);
    `}
  }

  li {
    display: flex;
    &:not(:last-child) {
      margin-bottom: var(--4xs);
    }

    &::before {
      content: '\u00b7';
      margin-right: var(--4xs);
      ${media.smallDown`
        display: none;
      `}
    }
  }
`

export const ProjectTitle = styled.h1`
  grid-column: 1 / -1;
  font-variation-settings: "wght" calc(var(--bold) + 50), "wdth" var(--wide);

  ${media.mediumUp`
    margin-bottom: var(--s) !important;
  `}

  a {
    text-decoration: none;
  }

  svg {
    vertical-align: middle;
    ${media.smallDown`
      width: var(--s);
    `}
  }
`
