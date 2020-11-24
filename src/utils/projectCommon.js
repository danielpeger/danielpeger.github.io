import styled, { css } from "styled-components"
import media from "./media"
import Section from "../components/Section"
import Img from "gatsby-image"

export const ProjectImage = styled(Img)`
  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}
`

export const ProjectSection = styled(Section)``

export const Hero = styled.figure`
  margin-top: 0;
  margin-bottom: var(--xl);

  ${media.smallDown`
    display: ${props => props.mobile ? 'block' : 'none'};
  `}

  ${media.mediumUp`
    display: ${props => props.mobile ? 'none' : 'block'};
  `}
`

export const ProjectMain = styled.main`
  ${media.smallDown`
    &:last-of-type {
      margin-bottom: var(--4xl) !important;
    }
  `}

  table,
  figure:not(${Hero}) {
    margin-top: var(--xxl);
    margin-bottom: var(--xxl);
  }
`

export const ProjectInfo = styled.aside`
  ${media.smallDown`
    margin-bottom: var(--4xl);
  `}

  ${media.mediumUp`
    grid-row: 1;
  `}

  section {
    ${media.smallDown`
      display: flex;
      align-items: baseline;
    `}
  }

  h4 {
    margin-top: 0;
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
      content: "\u00b7";
      margin-right: var(--4xs);
      ${media.smallDown`
        display: none;
      `}
    }
  }
`

export const ProjectTitle = styled.h1`
  margin-bottom: var(--xl);

  ${media.mediumDown`
    grid-column: 1 / -1;
  `}

  ${media.largeUp`
    grid-column: 2 / -2;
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

export const AsideBox = styled.aside`
  background: var(--whitesmoke);
  border-top: 4px solid var(--lightgray);
  padding: var(--xs);

  ${media.mediumUp`
    margin-top: var(--3xl);
  `}

  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}

  p {
    font-size: var(--s);
    line-height: var(--l);
  }

  h4 {
    margin-top: 0;
    margin-bottom: var(--3xs);
  }
`
