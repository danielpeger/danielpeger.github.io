import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Img from "gatsby-image"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectAside,
  useAsset,
} from "../utils/projectCommon"
import LinkArrow from "../assets/icon/linkArrow.svg"

export default function KinjaNav() {
  return (
    <Root>
      <SEO
        title={`Redesigning Kinja Navigation - Daniel PÃ©ger`}
        pathname={"kinjanav"}
        image={"/ccbpMetaImage.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://www.kinja.com/">
            Redesigning Kinja Navigation <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Img fluid={useAsset("ccbp/hero.jpg")} />
          <h2>Overview</h2>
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
          <h2>Problem</h2>
          <p>
            Kinja in 2018 had many story formats and categorization options but
            navigation lagged behind. There was no consinstent component that'd
            follow you where you went, you could easily click on an article and
            have the top logo and navigation links change or even disappear
            completely.
          </p>
          <p>We set out 3 business goals</p>
          <ul>
            <li>
              Increase User Engagement by allowing readers to seamlessly explore
              content across site homepages, verticals, and permalinks.
            </li>
            <li>
              Expand individual Brand Voice for each site while maintaining
              simplicity of a consistent Navigation UI.
            </li>
            <li>
              Network Effect: Introduce users to sites across the network
              through a clear Navigation structure.
            </li>
          </ul>
          <p>
            Another hypothesis of ours was most of our readers have little sense
            of hierarchy and struggle to distingush main sites from sections.
          </p>
          <p>
            When we decided to redesign we primariliy targeted readers, but
            wanted to introduce improvements for editors and advertisers as
            well.
          </p>
          <h2>Role, team</h2>
          <p>
            The project was a team effort of 5 designers, we shared research,
            ideation, prototyping and testing tasks as much as possible.
          </p>
          <p>
            I interviewed 5 readers, designed one of the 3 concepts we tested,
            and helped polish the final product - both in visual design and CSS.
          </p>
          <h2>Scope and constrainst</h2>
          <p>
            We started working opn the project in November 2018 and released the
            new nav for 100% of our users in May 2019.
          </p>
          <h2>Process</h2>
          <h3>Data and Assumptions</h3>
          <p>Google Analytics click events</p>
          <div>
            <h4>
              Sessions with navigation clicks as a proportion of all sessions
            </h4>
            <div>
              <span>Homepages</span>
              <div>
                <div>
                  <span>Network nav</span>
                  <progress value="445" max="1000">
                    4.45%
                  </progress>
                </div>
                <div>
                  <span>Section nav</span>
                  <progress value="185" max="1000">
                    1.85%
                  </progress>
                </div>
              </div>
            </div>
            <div>
              <span>Article pages</span>
              <div>
                <div>
                  <span>Network nav</span>
                  <progress value="118" max="1000">
                    1.18%
                  </progress>
                </div>
                <div>
                  <span>Section nav</span>
                  <progress value="101" max="1000">
                    1.01%
                  </progress>
                </div>
              </div>
            </div>
          </div>
          <p>
            We were surprised to learn that the network nav has higher usage
            than section navs, especially on homepages.
          </p>
          <p>
            We then moved on and listed assumed user goals, ranked in order of
            importance:
          </p>
          <table>
            <tr>
              <td>As a user I want to...</td>
            </tr>
            <tr>
              <td>Know where I am</td>
              <td>21</td>
            </tr>
          </table>
          <h3>Ideation</h3>
          <p>
            Then we did a bit of competitor analysis, and had a design
            sprint-style whiteboarding session: we skecthed out a couple of
            concepts and dot-voted on them.
          </p>
          <p>
            We ended up creating 3 high-fidelity prototypes to test them against
            ourt current nav. I designed Kibbon, a concept based on a
            ribbon-style networtk nav.
          </p>
          {/* Illustration: initial prototypes */}
          <h3>testing</h3>
          <p>
            This project was a watershed for us in qualitative testing. We knew
            we needed to talk to people and understand our readers to find out
            what works in the designs. We went on a search for tools and built
            out a new, robust recruitment and testing process that we reused on
            several future projects.
          </p>
          <p>We used a rectruitmemnt platform, wrote a screener and </p>
          <p>
            Turns out many people find the black network bar useful. A/B
            Experiment with removing the black network navigation bar: a drop in
            network navigation clicks, backlash from readers. V2: Keeping the
            bar but removing the dropdown: smaller drop, decided it's worth it,
            because the dropdown isn't the experience we want to give for
            browsing our sites.
          </p>
          <h2>Outcomes</h2>
          <p>
            A/B test: "the new nav performed better or the same as what we have"
            "Moving the search and profile menu out of the black network
            navigation bar improved CTR" "Nav CTR improved or stayed the same on
            the frontpage and permalink."
          </p>
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://www.kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h3>Year</h3>
            <p>2018-19</p>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Navigation redesign</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>User testing</li>
              <li>Visual design</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>Design sprint</li>
              <li>Pingpong</li>
              <li>Sketch</li>
              <li>Invision</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
      <Nav prev="/indexhu" />
    </Root>
  )
}
