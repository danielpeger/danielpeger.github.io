import React from "react"
import styled from "styled-components"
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
import LinkArrow from "../../static/icon/linkArrow.svg"
import ClickData from "../components/ClickData"
import UserGoalTable from "../components/UserGoalTable"
import CompareImages from "../components/CompareImages"
import Yep from "../../static/icon/yep.svg"
import Nope from "../../static/icon/nope.svg"

const LearningsTable = styled.table`
  tr {
    vertical-align: top;
  }

  td {
    line-height: var(--l);
    font-size: var(--s);

    div {
      margin-bottom: var(--4xs);
    }
  }

  tr:not(:first-child) td {
    padding-top: var(--m);
  }

  tr:not(:last-child) td:not(:first-child) {
    padding-bottom: var(--m);
    border-bottom: 1px solid var(--lightgray);
  }

  td:not(:last-child) {
    padding-right: var(--3xs);
  }

  td:nth-child(2) {
    width: 33%;
  }
`

const Allcaps = styled.strong`
  text-transform: uppercase;
  line-height: var(--s);
  font-size: var(--xxs);

  &:not(:last-child) {
    padding-right: var(--xxs);
  }
`

export default function KinjaNav() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Navigation Coherent - Daniel PÃ©ger`}
        pathname={"kinjanav"}
        image={"/ccbp/meta.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://www.kinja.com/">
            Making Kinja Navigation Coherent <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <h2>In a nutshell</h2>
          <p>
            By 2018 Kinja had become a full-fledged publishing platform with
            rich discovery and presentation features, but navigation lagged
            behind. <mark>People could easily get lost</mark>: click on a story
            on the home page and not find a link back, or have parts of the nav
            or even the entire nav disappear on some sections. There was no
            sense of a stable context that'd follow you around. The design team
            set out to fix this. While at it we also reworked the nav to
            highlight most-used features and better take advantage of the
            cross-site network effect our platform generated.
          </p>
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
          <h2>Problem and goals</h2>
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
          <ClickData />
          <p>
            We were surprised to learn that the network nav has higher usage
            than section navs, especially on homepages and given that the
            network nav was hidden on small screens.
          </p>
          <p>
            We continued by listing user goals and ranking them in order of
            assumed importance - basing our assumptions on click data and
            previous qualitative research.
          </p>
          <UserGoalTable />
          <h3>First round of ideation</h3>
          <figure>
            <Img fluid={useAsset("kinjanav/sketches.jpg")} />
            <figcaption>Some of our initial sketches</figcaption>
          </figure>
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
          {/* Illustration: prototypes (interactive?) */}
          <h3>First round of testing</h3>
          <p>
            This project was a watershed for us in qualitative testing. The
            foundations we laid out were reused on several future projects.
            Together with my teammates we agreed on guidelines, wrote a test and
            analysis plan, perfected our interview skills with friends, wrote a
            recruitment screener and a questionaire.
          </p>
          {/* Illustration: guidelines, screener, questionaire */}
          <p>
            I found and managed the platform we used for recruitment, wrote the
            actual task scenarios, and put together the scoring sheet where we
            processed data.
          </p>
          {/* Illustration: pingpong, tasks, scoring */}
          <p>
            We interviewed 3-4 people per concept, 14 people in total. Mobile
            and desktop prototypes were shown to equal number of people. We
            asked interviewees to perform 5 tasks and rated prototypes on a
            3-step scale (success/mixed/fail). The tasks were the following:
          </p>
          <ul>
            <li>“What site are you on?”</li>
            <li>“How'd you go about finding out more about this site?”</li>
            <li>
              “How'd you go about finding an article you read here a few days
              ago?”
            </li>
            <li>“How'd you change your profile picture?”</li>
            <li>"How'd you check if there's a new video up?”</li>
          </ul>
          <figure>
            <Img fluid={useAsset("kinjanav/scoring.png")} />
            <figcaption>Task scoring sheet</figcaption>
          </figure>
          <p>
            We also asked a couple of qualitative and attitudinal questions
            during debriefing:
          </p>
          <ul>
            <li>“How would you describe Gizmodo to a friend?”</li>
            <li>“How would you describe Paleofuture to a friend?”</li>
            <li>
              “What do you think the relationship between Gizmodo and
              Paleofuture is?”
            </li>
            <li>“What other sites is Gizmodo affiliated with?”</li>
            <li>
              "How does this site compare to the ones you read? What do you like
              and dislike about it?”
            </li>
          </ul>
          <h4>Findings on the first round</h4>
          <LearningsTable>
            <tr>
              <td>
                <Yep />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>Know where I am</Allcaps>{" "}
                  <Allcaps>go back to the front page</Allcaps>
                </div>
                Keeping the site logo at consistent place across pages helps
                orient people.
              </td>
            </tr>
            <tr>
              <td>
                <Nope />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>Know where I am</Allcaps>
                </div>
                Section logo next to the site logo confused people when we asked
                them what site they're on.
              </td>
            </tr>
            <tr>
              <td>
                <Nope />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>Know where I am</Allcaps>
                </div>
                Sections header were repeatedly confused for an ad.
              </td>
            </tr>
            <tr>
              <td>
                <Yep />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>Know where I am</Allcaps>
                  <Allcaps>quickly go to a section</Allcaps>
                </div>
                A tab-bar like section nav with exactly one active item helps
                orient people and establish hierarchy. "These are sections of
                the main site"
              </td>
            </tr>
            <tr>
              <td>
                <Nope />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>find articles</Allcaps>
                  <Allcaps>access profile features</Allcaps>
                </div>
                Our bespoke icon ideas confused people when trying to navigate.
                "The explore button is really ambigous." "I think the grid icon
                would take me to more articles."
              </td>
            </tr>
            <tr>
              <td>
                <Yep />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>find articles</Allcaps>
                  <Allcaps>access profile features</Allcaps>
                </div>
                Prototypes with familiar icons had 100% completion rate on taks
                #3 and #4.
              </td>
            </tr>
            <tr>
              <td>
                <Yep />
              </td>
              <td>
                <Img fluid={useAsset("kinjanav/logoattop.jpg")} />
              </td>
              <td>
                <div>
                  <Allcaps>find out what this site is about</Allcaps>
                </div>
                On prototypes where a tagline was presented next to the logo,
                almost all participants referenced it when asked to describe the
                site.
              </td>
            </tr>
          </LearningsTable>
          <h3>2nd round of ideation</h3>
          <p>
            With the learnings in our hand we did an other round of wireframing,
            we merged the elements of prevous designs that worked and threw out
            the ones that didn't.
          </p>
          <ul>
            <li>Mostly based on kibbon</li>
            <li>Top logo doesn't change when you navigate</li>
            <li>
              Keep strong section headers since this is an editorial need, but
              make them look more integrated
            </li>
            <li>
              Add network tiles to the bottom of hamburger menu to boost network
              recognition
            </li>
          </ul>
          <h3>Second round of testing</h3>
          <h4>Findings from second round of testing</h4>
          <h2>Implementation</h2>
          <p>
            Turns out many people find the black network bar useful. A/B
            Experiment with removing the black network navigation bar: a drop in
            network navigation clicks, backlash from readers. V2: Keeping the
            bar but removing the dropdown: smaller drop, decided it's worth it,
            because the dropdown isn't the experience we want to give for
            browsing our sites.
          </p>
          <p>
            A/B test: "the new nav performed better or the same as what we have"
            "Moving the search and profile menu out of the black network
            navigation bar improved CTR" "Nav CTR improved or stayed the same on
            the frontpage and permalink."
          </p>
          <figure>
            <CompareImages
              leftSrc="kinjanav/vertical-after.jpg"
              rightSrc="kinjanav/vertical-before.jpg"
            />
            <figcaption>
              <a href="https://earther.gizmodo.com/">Earther</a> before (right)
              and after (left). Slide to compare.
            </figcaption>
          </figure>

          <h2>Outcomes</h2>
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
            <p>Navigation redesign</p>
          </section>
          <section>
            <h3>My role</h3>
            <ul>
              <li>UX design</li>
              <li>Visual design</li>
              <li>User testing</li>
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
      <Nav next="/kds" />
    </Root>
  )
}
