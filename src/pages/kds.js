import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Img from "gatsby-image"
import Video from "../components/Video"
import {
  Hero,
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectInfo,
  useAsset,
} from "../utils/projectCommon"
import LinkArrow from "../../static/icon/linkArrow.svg"

export default function Kinja() {
  return (
    <Root>
      <SEO
        title={`Shaping Kinja’s Product Language - Daniel Péger`}
        pathname={"kds"}
        image={"/kds/meta.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://gawkermedia.github.io/kinja-components">
            Shaping Kinja’s Product Language <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Hero>
            <Video
              src={useAsset("kds/hero.mp4")}
              bgColor="#d6a2e9"
              loop
              mask={"4"}
            />
          </Hero>
          <p>
            *Even though the offical name of our system is Kinja Design System,
            I like to use the word <em>Product Language</em> beacause it's even
            more descriptive. XY has a great talk on this.
          </p>
          <p>
            <a href="https://kinja.com/">Kinja</a> is the publishing platform
            powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and 5 other
            sites. Together Kinja brands reach around{" "}
            <em>100 million unique readers a month.</em>
          </p>
          <p>
            I've been in the Kinja team since 2018. In my first year I was
            responsible for improving our design system. It was an atomic,
            bottom-up redesign project of both our UI and workflows. Here are
            the 3 goals I set to myself and the ways I worked towards them:
          </p>
          <ol>
            <li>
              <span>
                <strong css="display:block;">
                  Bring designers and developers together
                </strong>{" "}
                Contrary to{" "}
                <a href="https://bradfrost.com/blog/post/the-workshop-and-the-storefront/">
                  Brad Frost's recommendation
                </a>
                , we made our workshop and storefront the same place. We took
                Storybook, a tool already used and loved by developers, and
                added styleguide documentation. We retired our static
                styleguide, replaced it with Storybook and thereby got a
                living-breathing resource used every day by both teams.
              </span>
            </li>
            <li>
              <span>
                <strong css="display:block;">Refine foundations</strong>I
                tackled accessibility, colors, typography, iconography, spacing,
                layout and more; trying to design simple, systematic solutions
                that work well for all our brands.
              </span>
            </li>
            <li>
              <span>
                <strong css="display:block;">Tools, not rules</strong> A good
                design system should be easier to follow than to ignore, because
                it elliminates guesswork. As a maintainer, one of my primary
                goals was to simplify adoption. For designers I built a Sketch
                library, a Sketch template and a data plugin. For developers we
                created linters that check color-contrast and spacing
                guidelines, and a utility that makes it a breeze to align
                elements to the layout grid.
              </span>
            </li>
          </ol>
          <p>
            <a href="https://gawkermedia.github.io/kinja-components">
              See the Kinja Storybook live here
            </a>
          </p>
        </ProjectMain>
        <ProjectInfo>
          <section>
            <h4>Client</h4>
            <p>
              <a href="https://kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h4>Year</h4>
            <p>2018-</p>
          </section>
          <section>
            <h4>Scope</h4>
            <p>Design system</p>
          </section>
          <section>
            <h4>Role</h4>
            <ul>
              <li>Designer</li>
              <li>Developer</li>
            </ul>
          </section>
          <section>
            <h4>Tools</h4>
            <ul>
              <li>React</li>
              <li>Storybook</li>
              <li>Sketch API</li>
            </ul>
          </section>
        </ProjectInfo>
      </ProjectSection>
      <Nav prev="/kinjanav" next="/indexhu" />
    </Root>
  )
}
