import React from "react"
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
  ${media.smallDown`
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

const AnchorWithIcon = styled.a`
  svg {
    margin-right: var(--3xs);
    fill: currentColor;
    vertical-align: middle;
  }
`

export default function About() {
  return (
    <AboutSection>
      <AboutMain>
        <h2>About Me</h2>
        <p>
          My full name is Daniel PÈger.{" "}
          <Mark background={"/highlight/about.svg"}>I'm a generalist</Mark>. I
          love building useful and fun things, explaining ideas, making sense of
          complexity.{" "}
          <a href="https://www.youtube.com/watch?v=yJDv-zdhzMY">
            Douglas Engelbart
          </a>
          , <a href="https://vimeo.com/36579366">Bret Victor</a>,{" "}
          <a href="https://www.relay.fm/presentable/19">Tristan Harris</a> and{" "}
          <a href="https://youtu.be/szt7f5NmE9E">Yuval Harari</a> are some of
          the people who inspire me the most. I work to see humanity's
          potentials actualized, envisioning a world where technology expands
          our minds instead of slowing us down.
        </p>
        <p>
          I live in Budapest, Hungary. I studied business here and in Dublin,
          then went on to learn to code at a software startup. Since 2016 I've
          been in the media industry desigining, prototyping and testing tools
          and experiences that enhance journalists' relationships with their
          readers.
        </p>
        <p>
          When not at my desk you'll most likely find me out in nature, in a
          cinema or in a swimming pool.
        </p>
        <p>
          I'm currently open to full-time remote positions.{" "}
          <a href="/DanielPeger.pdf">See my resum√© here</a>, and don't hesitate
          to <a href="mailto:pegerdaniel@gmail.com">get in touch</a> if there's
          a problem I can help you solve.
        </p>
      </AboutMain>
      <AboutAside>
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
