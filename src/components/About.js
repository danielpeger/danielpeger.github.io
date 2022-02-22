import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import Img from "gatsby-image"
import Section from "./Section"
import Mail from "../../static/icon/mail.svg"
import Github from "../../static/icon/github.svg"
import Codepen from "../../static/icon/codepen.svg"
import Linkedin from "../../static/icon/linkedin.svg"
import useAsset from "../utils/useAsset"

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

  h3 {
    margin-top: 0;
  }
`

const AboutAside = styled.aside`
  ${media.xSmallOnly`
    display: contents;
    section {
      grid-column: 1 / 3;
    }
  `}

  ${media.smallOnly`
    width: 100%;
    display: flex;
    justify-content: space-between;
    section:last-of-type {
      text-align: right;
    }
  `}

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
    width: 100%;
    padding-right: var(--s);
    grid-column: 3 / 5;
    grid-row: span 10;
  `}
  ${media.smallUp`
    display: none;
  `}
`

export default function About() {
  return (
    <AboutSection>
      <AboutMain>
        <h3>About Me</h3>
        <p>I work to see human potential
          actualized, envisioning a world where technology expands our minds and elevates the best of our nature: love and curiosity. <a href="https://www.youtube.com/watch?v=yJDv-zdhzMY">
            Douglas Engelbart
          </a>
          , <a href="https://vimeo.com/36579366">Bret Victor</a>,{" "}
          <a href="https://www.relay.fm/presentable/19">Tristan Harris</a> and{" "}
          <a href="https://youtu.be/szt7f5NmE9E">Yuval Harari</a> are some of
          my heroes.
        </p>
        <p>
          I'm most experienced in human-computer interaction, but I'm a generalist. I love building useful and fun things, exploring
          ideas, making sense of complexity while keeping a wide perspective. Specialization is for machines.
        </p>
        <p>My job is to play. I'm doing it by free choice because it's something I truly enjoy. I'm in the game to make good software and enough money to sustain it, not the other way around. I look for partners who share this sentiment.</p>
        <p>
          I live in Budapest, Hungary. I studied business, then learned to code at my first job. Since 2016 I've been in the media industry desigining, prototyping
          and testing experiences that enhance journalists'
          relationships with their readers.
          <a href="/DanielPeger.pdf">See my resumé here</a>, and don't hesitate
          to <a href="mailto:pegerdaniel@gmail.com">get in touch</a> if there's
          a problem I can help you solve.
        </p>
        <p>
          I realize the limits of my work. Computers are a great aid in our world of language, numbers and other made-up symbols, but life is about so much more. 
          <blockquote>
           “The mystery of life is not a problem to be solved, but a reality to be experienced.” - J. J. van der Leeuw
          </blockquote>
          When not at my desk you'll most likely find me out in nature, with family and friends, in the kitchen, in a swimming pool, or in a cinema.
        </p>
      </AboutMain>
      <AboutAside>
        <MobileHeadshotContainer>
          <Img fluid={useAsset("headshot/mobile.png")} />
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
