import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"
import LinkArrow from "../../static/icon/linkArrow.svg"
import Mark from "../components/Mark"

export default function Frontpages() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Front Pages Modular - Daniel Péger`}
        pathname={"onion"}
        image={"/onionMetaImage.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://www.theonion.com/">
            Making Kinja Front Pages Modular <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="onion" color="#029254"></Carousel>
          <p>
            <a href="https://kinja.com/">Kinja</a> is the publishing platform
            powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and 5 other
            sites. Together Kinja brands reach around{" "}
            <em>100 million unique readers a month.</em> Kinja started out in
            2004 as a blogging engine with reverse-chronological feeds. Today
            most publications on the platform have evolved from blogs to
            high-volume news publishers.
          </p>
          <p>
            As the sites grew they found the feed format limiting, saying their
            most important stories sank too quickly. Our challenge was to find a
            solution that allows them to highlight their best stories while
            keeping their workflows efficient. We ended up shipping{" "}
            <Mark background={"/highlight/onion.svg"}>
              a modular front page that supports a blend of manual and
              algorithmic curation,
            </Mark>{" "}
            alongside with a powerful editor interface. We launched the new page
            on The Onion in January 2020, and we're continuing to add it to
            other Kinja sites in the coming months.
          </p>
          <p>
            We wanted to make a platform-wide, reusable system. We started our
            process by interviewing all 10 editorial teams to prioritize
            solutions to common problems. Then we started working more closely
            with the Onion: we created 2 iterations of wireframes, and 1 final
            visual design. Our process was lean, we went from idea to first
            functional prototype in a single month, and to public release in 2
            months.
          </p>
          <p>
            <strong>Pageviews/session</strong> and{" "}
            <strong>time spent on page</strong> increased somewhat after
            release. Also, despite the new page packing more functionality than
            the previous one, <strong>page performance </strong>
            metrics improved 30-50%, sparing readers hundreds of hours of load
            time every day. Qualitative feedback was mostly positive from
            editorial and readership. We received comments like:{" "}
            <em>
              "The aesthetic more closely mirrors what we're parodying", "It
              gives us much more control", "It feels more browsable", "I get
              more headlines in fewer scrolls".
            </em>
          </p>
          <p>
            <a href="https://www.theonion.com/">
              See the live Onion front page here
            </a>
          </p>
          <Nav next="/kds" />
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Page redesign</li>
              <li>Page editor interface</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>Layout design</li>
              <li>Development</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>Sketch</li>
              <li>React</li>
              <li>Styled-components</li>
              <li>Storybook</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
    </Root>
  )
}
