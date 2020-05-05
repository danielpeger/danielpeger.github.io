import React from "react"
import styled from "styled-components"
import media, { breakpoints } from "../utils/media"
import Img from "gatsby-image"
import { useStaticQuery, graphql } from "gatsby"
import Section from "./Section"
import Mark from "../components/Mark"
import Mail from "../../static/icon/mail.svg"
import Github from "../../static/icon/github.svg"
import Codepen from "../../static/icon/codepen.svg"
import Linkedin from "../../static/icon/linkedin.svg"

const AboutSection = styled(Section)`
  grid-auto-flow: dense;
  ${media.xSmallOnly`
    margin-bottom: calc(2 * var(--5xl));
  `}
  ${media.smallUp`
    margin-bottom: calc(2 * var(--6xl));
  `}
`

const AboutMain = styled.main`
  ${media.xSmallOnly`
    display: flex;
    flex-direction: column;
  `}
`

const AboutAside = styled.aside`
  ${media.xSmallOnly`
    display: contents;
    section {
      grid-column: 1 / 3;
    }
  `}
  ${media.smallOnly`
    display: flex;
    justify-content: space-between;
    section:last-of-type {
      text-align: right;
    }
  `}

  h3 {
    margin-bottom: var(--xxs);
  }

  li:not(:last-child) {
    margin-bottom: var(--3xs);
  }

  li:last-child {
    margin-bottom: 0;
  }
`

const MobileHeadshotContainer = styled.div`
  ${media.xSmallOnly`
    padding-right: var(--s);
    grid-column: 3 / 5;
    grid-row: span 10;
  `}
  ${media.smallUp`
    display: none;
  `}
`

const DesktopHeadshot = styled(Img)`
  ${media.xSmallOnly`
    display: none;
  `}
  ${media.smallOnly`
    /* 2 grid columns */
    width: calc(
      ((100vw - (2 * var(--4xl)) - (5 * var(--m))) / 3) + var(--m)
    );
  `}
  ${media.smallUp`
    float: right;
    margin-left: var(--m);
    margin-bottom: var(--m);
  `}
  ${media.mediumOnly`
    /* 3 grid columns */
    width: calc(
      ((100vw - (2 * var(--6xl)) - (9 * var(--6xl))) / 10 * 3) + var(--6xl) + var(--6xl)
    );
  `}
  ${media.largeOnly`
    /* 3 grid columns */
    width: calc(
      ((${breakpoints.largeMin -
        50}px - (2 * var(--5xl)) - (11 * var(--xs))) / 4) + var(--xs) + var(--xs)
    );
  `}
  ${media.xLargeOnly`
    /* 3 grid columns */
    width: calc(
      ((${breakpoints.largeMin}px - (2 * var(--xxl)) - (11 * var(--xs))) / 4) + var(--xs) + var(--xs)
    );
  `}
`

const AnchorWithIcon = styled.a`
  svg {
    margin-right: var(--3xs);
    fill: currentColor;
    vertical-align: middle;
  }
`

export default function About() {
  const headshots = useStaticQuery(query)
  const headshotMobile = headshots.allFile.edges.find(
    headshot => headshot.node.name === "mobile"
  )
  const headshotDesktop = headshots.allFile.edges.find(
    headshot => headshot.node.name === "desktop"
  )
  return (
    <AboutSection>
      <AboutMain>
        <h2>About Me</h2>
        <DesktopHeadshot fluid={headshotDesktop.node.childImageSharp.fluid} />
        <p>
          I love building useful and fun things, explaining ideas, making sense
          of complexity. I'm a{" "}
          <Mark background={"/highlight/about.svg"}>generalist</Mark>, driven by
          the vision of tech enhancing humanity.{" "}
          <a href="https://www.youtube.com/watch?v=yJDv-zdhzMY">
            Douglas Engelbart
          </a>
          , <a href="https://vimeo.com/36579366">Bret Victor</a>,{" "}
          <a href="https://www.relay.fm/presentable/19">Tristan Harris</a> and{" "}
          <a href="https://youtu.be/szt7f5NmE9E">Yuval Harari</a> are some of
          the people who inspire me the most.
        </p>
        <p>
          I studied business in Budapest & Dublin, and have been working in the
          media industry as a product designer / frontend developer since 2015.
        </p>
        <p>
          When not at my desk you'll most likely find me out in nature, in a
          cinema or in a swimming pool.
        </p>
        <p>
          <a href="/DanielPeger.pdf">See my resumé here</a>, and don't hesitate
          to <a href="mailto:pegerdaniel@gmail.com">get in touch</a> if you have
          a cool idea!
        </p>
      </AboutMain>
      <AboutAside>
        <MobileHeadshotContainer>
          <Img fluid={headshotMobile.node.childImageSharp.fluid} />
        </MobileHeadshotContainer>
        <section>
          <h3>Contact</h3>
          <ul>
            <li>
              <AnchorWithIcon href="mailto:pegerdaniel@gmail.com">
                <Mail />
                Mail
              </AnchorWithIcon>
            </li>
          </ul>
        </section>
        <section>
          <h3>On the web</h3>
          <ul>
            <li>
              <AnchorWithIcon href="https://github.com/danielpeger">
                <Github />
                Github
              </AnchorWithIcon>
            </li>
            <li>
              <AnchorWithIcon href="https://codepen.io/danielpeger">
                <Codepen />
                Codepen
              </AnchorWithIcon>
            </li>
            <li>
              <AnchorWithIcon href="https://www.linkedin.com/in/danielpeger/">
                <Linkedin />
                Linkedin
              </AnchorWithIcon>
            </li>
          </ul>
        </section>
      </AboutAside>
    </AboutSection>
  )
}

const query = graphql`
  query {
    allFile(filter: { relativePath: { regex: "/headshot/" } }) {
      edges {
        node {
          name
          childImageSharp {
            fluid(maxWidth: 350) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
        }
      }
    }
  }
`
