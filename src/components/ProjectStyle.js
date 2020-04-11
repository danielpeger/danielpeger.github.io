import styled from "styled-components"
import media from "../utils/media"
import Section from "./Section"

export const ProjectSection = styled(Section)`
  ${media.mediumUp`
    margin-bottom: var(--10xl);
  `}
`

export const ProjectMain = styled.main`
  ${media.smallDown`
    margin-bottom: var(--xl);
  `}
`

export const ProjectAside = styled.aside`
  ${media.xSmallOnly`
    padding: var(--4xl) var(--m) var(--7xl) var(--m);
    margin-right: calc(-1 * var(--m));
    margin-left: calc(-1 * var(--m));
  `}

  ${media.smallOnly`
    padding: var(--4xl) var(--xxl) var(--7xl) var(--xxl);;
    margin-right: calc(-1 * var(--xxl));
    margin-left: calc(-1 * var(--xxl));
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
      margin-bottom: var(--6xs);
    `}
  }

  li {
    display: flex;
    &:not(:last-child) {
      margin-bottom: var(--8xs);
    }

    &::before {
      content: '\u00b7';
      margin-right: var(--8xs);
      ${media.smallDown`
        display: none;
      `}
    }
  }
`

export const ProjectTitle = styled.h1`
  grid-column: 1 / -1;
  margin-bottom: var(--m) !important;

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
