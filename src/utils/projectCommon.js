import styled, { css } from "styled-components"
import media from "./media"
import Section from "../components/Section"
import { useStaticQuery, graphql } from "gatsby"
import Img from "gatsby-image"

export const ProjectImage = styled(Img)`
  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}
`

export const ProjectSection = styled(Section)`
  ${media.mediumUp`
    margin-top: var(--xl);
    margin-bottom: var(--5xl);
  `}
`

export const Hero = styled.figure`
  margin-top: 0;
  margin-bottom: var(--xl);
`

export const ProjectMain = styled.main`
  ${media.smallDown`
    margin-bottom: var(--4xl) !important;
  `}
`

export const ProjectInfo = styled.aside`
  ${media.smallDown`
    margin-bottom: var(--4xl);
  `}

  ${media.mediumUp`
    grid-row: 2;
  `}

  section {
    ${media.smallDown`
      display: flex;
      align-items: baseline;
    `}
  }

  h4 {
    margin-top: 0;
    cfont-variation-settings: "wght" var(--bold), "wdth" var(--narrow);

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
  font-variation-settings: "wght" calc(var(--bold) + 50), "wdth" var(--wide);
  margin-bottom: var(--m);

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

export const useAsset = (path, returnPublicUrl = false) => {
  const file = useStaticQuery(query).allFile.edges.find(edge =>
    edge.node.relativePath.includes(path)
  )
  if (file.node.childImageSharp && !returnPublicUrl) {
    return file.node.childImageSharp.fluid
  } else {
    return file.node.publicURL
  }
}

const query = graphql`
  query {
    allFile {
      edges {
        node {
          relativePath
          publicURL
          childImageSharp {
            fluid(maxWidth: 900) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
        }
      }
    }
  }
`
