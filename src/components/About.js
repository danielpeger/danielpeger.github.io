import React from "react"
import { useStaticQuery, graphql } from "gatsby"
import styled from "styled-components"
import media, { breakpoints } from "../utils/media"
import Img from "gatsby-image"
import Section from "./Section"
import Mark from "../components/Mark"
import Mail from "../../static/icon/mail.svg"
import Github from "../../static/icon/github.svg"
import Codepen from "../../static/icon/codepen.svg"
import Linkedin from "../../static/icon/linkedin.svg"

const AboutSection = styled(Section)`
  grid-auto-flow: dense;
  ${media.xSmallOnly`
    margin-bottom: var(--7xl);
  `}
  ${media.smallUp`
    margin-bottom: var(--7xl);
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

  li::before {
    content: "";
    margin: 0;
  }

  li:not(:last-child) {
    margin-bottom: var(--3xs);
  }

  li:last-child {
    margin-bottom: 0;
  }
`

const AnchorWithIcon = styled.a`
  svg {
    margin-right: var(--3xs);
    fill: currentColor;
    vertical-align: middle;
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

export default function About() {
  const headshots = useStaticQuery(query)
  const headshotMobile = headshots.allFile.edges.find(
    headshot => headshot.node.name === "mobile"
  )
  return (
    <AboutSection>
      <AboutMain>
        <h3>About Me</h3>
        <p>
          I'm a generalist. I love building useful and fun things, explaining
          ideas, making sense of complexity.{" "}
          <a href="https://www.youtube.com/watch?v=yJDv-zdhzMY">
            Douglas Engelbart
          </a>
          , <a href="https://vimeo.com/36579366">Bret Victor</a>,{" "}
          <a href="https://www.relay.fm/presentable/19">Tristan Harris</a> and{" "}
          <a href="https://youtu.be/szt7f5NmE9E">Yuval Harari</a> are some of
          the people who inspire me the most. I work to see human potential
          actualized, envisioning a world where technology expands our minds
          instead of slowing us down.
        </p>
        <p>
          I live in Budapest, Hungary. I studied business here and in Dublin,
          then learned to code at{" "}
          <a href="https://battlejungle.com/">Battlejungle</a>, a software
          startup. Since 2016 I've been in the media industry (first{" "}
          <a href="https://index.hu/">Index.hu</a>, now{" "}
          <a href="https://kinja.com/">G/O Media</a>) desigining, prototyping
          and testing tools and experiences that enhance journalists'
          relationships with their readers.
        </p>
        <p>
          When not at my desk you'll most likely find me out in nature, in a
          cinema or in a swimming pool.
        </p>
        <p>
          I'm currently open to full-time remote positions.{" "}
          <a href="/DanielPeger.pdf">See my resumé here</a>, and don't hesitate
          to <a href="mailto:pegerdaniel@gmail.com">get in touch</a> if there's
          a problem I can help you solve.
        </p>
      </AboutMain>
      <AboutAside>
        <MobileHeadshotContainer>
          <Img fluid={headshotMobile.node.childImageSharp.fluid} />
        </MobileHeadshotContainer>
        <section>
          <h4>Contact</h4>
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
          <h4>On the web</h4>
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
