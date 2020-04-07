import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Button from "../components/Button"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  LinkArrowDesktop,
  LinkArrowMobile,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"

export default function Kinja() {
  return (
    <Root>
      <SEO title={`Kinja Design System - Dani Péger`} pathname={"kinja"} />
      <GlobalStyle />
      <Header />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://gawkermedia.github.io/kinja-components">
            Kinja Design System <LinkArrowDesktop />
            <LinkArrowMobile />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="kinja" loopVideos></Carousel>
          <p>
            <a href="https://kinja.com/">Kinja</a> is the publishing platform
            powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and 5 other
            sites. Together Kinja brands reach around{" "}
            <em>100M unique readers a month.</em>
          </p>
          <p>
            I've been in the Kinja team since 2018. In my first year I was
            solely responsible for improving our design system. It was an
            atomic, bottom-up redesign project of both our UI and workflows.
            Here are the three goals I set and the way I worked towards them:
          </p>
          <ol>
            <li>
              <span>
                <strong css="display:block;">
                  Bring designers and frontenders closer together
                </strong>{" "}
                Contrary to{" "}
                <a href="https://bradfrost.com/blog/post/the-workshop-and-the-storefront/">
                  Brad Frost's recommendation
                </a>
                , we made our workshop and storefront the same place. We took
                Storybook, a tool already used and loved by developers, and
                added styleguide documentation. We retired our static styleguide
                and replaced it with Storybook, which therefore became a
                living-breathing cross-disciplinary resource.
              </span>
            </li>
            <li>
              <span>
                <strong css="display:block;">
                  Refine UI components, starting from the foundation
                </strong>
                I worked on accessibility, colors, typography, iconography,
                spacing, layout and more; trying to design simple, systematic
                solutions that work for all our brands.
              </span>
            </li>
            <li>
              <span>
                <strong css="display:block;">Tools, not rules</strong> A good
                design system is easier to follow than to ignore, because it
                gets rid of a lot of guesswork. Instead of excessive
                documentation and policing, I worked on utilities to simplify
                designer and developer adoption. For designers I built a Sketch
                Library, a Sketch Template and a Data Plugin. For developers we
                created linters that check color-contrast and spacing
                guidelines, and a utility that makes placing stuff on the layout
                grid a breeze.
              </span>
            </li>
          </ol>
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <ul>
              <li>G/O Media</li>
            </ul>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Design system</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>Maintainer</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>React</li>
              <li>Storybook</li>
              <li>Sketch API</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
    </Root>
  )
}
