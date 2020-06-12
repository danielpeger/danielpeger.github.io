import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"
import Mark from "../components/Mark"

export default function Onion() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Front Pages Modular - Daniel Péger`}
        pathname={"onion"}
        image={"/onionMetaImage.jpg"}
      />
      <GlobalStyle />
      <Header />
      <ProjectSection project>
        <ProjectTitle>Making Kinja Front Pages Modular</ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="onion" color="#029254"></Carousel>
          <p>what it was actually about</p>
          {/* picture of people, team, bp office, onion editorial? */}
          <p>
            I was part of a 5-person team at G/O Media in 2019 who laid out the
            foundation of an entireyl new page type and curation experience in
            our CMS, Kinja. We built this page type explicitly intended to
            replace the prevous front pages and we already launched it on The
            Onion, The A. V. Club, Deadspin and Gizmodo. This means our work
            reaches around 100 million unique readers a month already, and we're
            planning to launch it on even more G/O properties in the coming
            months.
          </p>
          <p>
            <h2>How we went into it</h2>
            bg, acquisition, motivations. time, budget, authority limitations
            This wasn'rt the ideal project. I actually was on the fence whether
            I should include it in my protfolio or not, because the process
            wasn't up to par with my and my team's standards. I decided to
            included it because I'm proud of the oputcome given the
            circumstances, we didn't have control over them and I know what we
            should have done differently .
          </p>
          <p>
            my role: making final visual designs from mockups, applying design
            system, optimizing maintainability and reusable component structure.
          </p>
          <p>Kinja background</p>
          <p>problem: reverse-chron feeds</p>
          <p>
            <h2></h2>research, getting to know the problem going to modular
            layout was pretty much a made editorial decision, according to their
            judgement it was better suited for the quantity of their content and
            how they want to present it
            <h3>
              reader side: prevous research: some people like the feed for its
              clarity some dislike it for being too loose, having to scroll too
              much. we knew we had to think about people who prefer feeds and
              there was no reason to remove the feed cpompletely.
            </h3>
            <h3>editorial side</h3>
            <ul>
              <li>etele's interviews</li>
              <li>most used module layouts</li>
              <li>click event tracking for 2 weeks</li>
            </ul>
            {/* grid of user goals illustrated */}
          </p>
          <p>design phases</p>
          <p>
            <h2>ideation and decisions</h2>
            dind't have time for ideation and exploration, we needed to gather
            the key decisions around making an minimal-effort solution -keeping
            the old curation module or write a new one?
            <ul>
              <li>
                make a fully modular homepage, don't keep any of the previous
                one. move previous one to new page in nav.
              </li>
              <li>addign algorithmic content</li>
              <li>
                platform-wide template system instead of separate site redesigns
              </li>
              <li>atomic approach: typographic system, cards, block layouts</li>
              <li>
                simplification, throwing out complicated unnecessary things:
                column reordering, layout settings within blocks
                {/* illustration: colnsolidating prev curation module to 2 layouts */}
              </li>
              <li></li>
              <li></li>
            </ul>
          </p>
          <p>
            code decisions: prevously stored curation module layout data in a
            complex json format keeping layout data static, in block component
            as css, since its unique to each block and non-editable keeping it
            dry using css mixins
          </p>
          <p>
            <h2>outcomes</h2>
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
            <h3>
              decisions we've struggled with/didn't make , thing we should've
              done differently
            </h3>
            <ul>
              <li>communication with sales</li>
              <li>commerce, splicing concept</li>
              <li>validative user testing</li>
            </ul>
          </p>
          <p>
            and finally here's the picture of the horse, our spirit animal who
            guided us through the process. long live the picture of the horse.
          </p>
          <p>
            <a href="https://www.theonion.com/">
              See the live Onion front page here
            </a>
          </p>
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
