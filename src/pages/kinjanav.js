import React from "react"
import styled from "styled-components"
import { Link } from "gatsby"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import {
  Hero,
  ProjectImage,
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectInfo,
  AsideBox,
  useAsset,
} from "../utils/projectCommon"
import LinkArrow from "../../static/icon/linkArrow.svg"
import ClickData from "../components/ClickData"
import UserGoalTable from "../components/UserGoalTable"
import CompareImages from "../components/CompareImages"
import LearningsTable from "../components/LearningsTable"
import Video from "../components/Video"

const TestList = styled.ol`
  padding: var(--m);
  background: var(--whitesmoke);
  mask-image: url(${`/imagemasks/3.png`});
  mask-size: 100% 100%;

  li:not(:last-child) {
    border-bottom: 1px solid var(--lightgray);
    padding-bottom: var(--xxs);
  }

  h4 {
    margin: 0 0 var(--m) 0;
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
          <Hero>
            <Video src={useAsset("kinjanav/hero.mp4")} mask={"3"} />
          </Hero>
          <h3>In a nutshell</h3>
          <p>
            In 2018-19 I was part of a 5-person design team rethinking
            navigation on the Kinja platform. The design team set out to fix
            this. While at it we also reworked the nav to highlight most-used
            features and better take advantage of the cross-site network effect
            our platform generated.
          </p>
        </ProjectMain>
        <AsideBox mask={"1"}>
          <h4>About Kinja</h4>
          <p>
            {" "}
            <a href="https://kinja.com/">Kinja</a> is a fully-featured CMS and
            publishing platform powering sites like{" "}
            <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and more.
            Together Kinja brands reach around{" "}
            <em>100 million unique readers a month.</em>
          </p>
        </AsideBox>
        <ProjectMain>
          <h3>How it started</h3>
          <p>
            By 2018 Kinja had many page types, story formats and categorization
            pages, but navigation lagged behind. There was no consinstent
            navigation component that'd follow you around and indicate where you
            are. <mark>The problem was people could easily get lost.</mark>{" "}
            Notice how navigation collapses on the example below : the section
            menu disappears, the logo changes and now links to the Muse front
            page. There's no immidiately apparent way to get back to the Jezebel
            front page.
          </p>
          <figure>
            <Video src={useAsset("kinjanav/problem.mp4")} loop mask={"1"} />
            <figcaption>
              Clicking on a Muse story on the Jezebel home page.
            </figcaption>
          </figure>
          <p>
            We knew a lot of visitors bounce back and forth between front page
            and articles. We had a strong inclination we could make their
            experience better and also boost engagement metrics as a result.
          </p>
          <p>
            Another hypothesis of ours was most of our readers have little sense
            of the hierachy between our brands and struggle to distingush main
            sites from sections (eg. The Muse is a branded section of Jezebel).
            We wanted to fix that too.
          </p>
          <p>
            We decided it's time for a redesign and set out 3 business goals:
          </p>
          <ul>
            <li>
              <span>
                Increase <mark>User Engagement</mark> by allowing readers to
                explore content across front pages, sections, and article pages
                with confidence.
              </span>
            </li>
            <li>
              <span>
                Expand individual <mark>Brand Voice</mark> for each site while
                maintaining simplicity of a consistent navigation UI.
              </span>
            </li>
            <li>
              <span>
                <mark>Network Effect</mark>: introduce users to sites across the
                network through a clear navigation structure.
              </span>
            </li>
          </ul>
          <h3>The team, constraints</h3>
          <p>
            The project was a team effort of 5 designers and 1 engineer. We
            shared research, ideation, prototyping and testing tasks as much as
            possible. The team was split between Europe and US, so most of the
            work was done asynchronously.
          </p>
          <p>
            I in particular designed one of the 3 candidate concepts, organized
            user interviews, conducted 6 of them, analyzed another 6, fit the
            winner concept into <Link to={"/kds"}>our design system</Link>, and
            helped implement it in CSS.
          </p>
          <h2>What we actually did</h2>
          <h3>1. Understand and emphatize</h3>
          <p>
            We looked at quantitative data from sources we already had. We were
            surprised to learn that the network nav has higher usage than
            section navs, especially on homepages, even though that the network
            nav was hidden on small screens.
          </p>
          <ClickData />
          <p>
            We primariliy targeted readers with this project, but wanted to
            introduce improvements for editors and advertisers as well. We
            continued by listing user goals and ranking them in order of assumed
            importance - trying to base our assumptions on data and previous
            qualitative research.
          </p>
          <UserGoalTable />
          <h3>2. Ideate</h3>
          <p>
            Then we did a bit of competitor analysis, and shared our ideas in a
            remote whiteboarding session. We skecthed out a couple of concepts
            and dot-voted on them.
          </p>
          <figure>
            <ProjectImage
              fluid={useAsset("kinjanav/sketches-1.jpg")}
              mask={"3"}
            />
            <figcaption>Some of our initial sketches</figcaption>
          </figure>
          <p>
            We landed on not one but three concepts. We wanted to compare them
            to each other and to our current navigation as control, to get the
            best possible results. <mark>We needed qualitative testing</mark>,
            because we wanted to get what goes on inside people's head when they
            actually use the interfaces we created.
          </p>
          <h3>3. Prototype</h3>
          <p>
            I was tasked to write the task scenarios the test would be based
            upon:
          </p>
          <TestList>
            <li>What site are you on?</li>
            <li>How'd you go about finding out more about this site?</li>
            <li>
              How'd you go about finding an article you read here a few days
              ago?
            </li>
            <li>How'd you change your profile picture?</li>
            <li>How'd you check if there's a new video up?</li>
          </TestList>
          <p>
            We went on to convert our concepts into 3 interactive prototypes
            designed to accomodate the task scenarios. The ratio of
            mobile-desktop kinja users was around 50-50 at that point, so we
            decided to created both mobile and desktop versions of each
            prototype.
          </p>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/kibbon.jpg")} mask={"1"} />
            <figcaption>
              "Kibbon" uses a ribbon-like network nav to visualize hierarchy.
              This is the prototype I designed.
            </figcaption>
          </figure>
          <figure>
            <ProjectImage
              fluid={useAsset("kinjanav/magiccards.jpg")}
              mask={"2"}
            />
            <figcaption>
              "Magic cards", a concept centered around extended branding and a
              full-page network nav with colorful tiles.
            </figcaption>
          </figure>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/odc.jpg")} mask={"4"} />
            <figcaption>
              The "ODC" prototype was based on a previous collaboration with a
              design agency. It treats the section nav as a tab-bar and the
              network nav as a slide-over menu.
            </figcaption>
          </figure>
          <h3>3. Test</h3>
          <p>
            This was the first time we heavily utilized qualitative user testing
            at Kinja. We had to lay out the foundations. We agreed on
            guidelines, wrote a test and analysis plan, perfected our interview
            skills with friends and wrote a recruitment screener.
          </p>
          <p>
            I found and managed the platform we used for recruitment, and put
            together the scoring sheet we used to process data. Tasks were rated
            on a 3-step scale (success/mixed/fail), like this:
          </p>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/scoring.png")} mask={"5"} />
            <figcaption>Task scoring sheet</figcaption>
          </figure>
          <p>
            We interviewed 3-4 people per prototype, 14 people in total. Mobile
            and desktop prototypes were shown to equal number of people.
          </p>
          <figure>
            <ProjectImage
              fluid={useAsset("kinjanav/interviews.png")}
              mask={"1"}
            />
            <figcaption>
              Screen recordings from the first round of interviews
            </figcaption>
          </figure>
          <h3>4. Analyze</h3>
          <p>
            We carefully watched back the recordings, rated tasks and took
            notes. No interviewer analyzed their own interview. In the end we
            had structured data (task completion rates) and a lot of
            unstructured notes and quotes from participants thinking aloud. We
            listed our conclusions and had a long meeting discussing what
            wortked and what didn't.
          </p>
          <LearningsTable />
          <h3>5. Do it again</h3>
          <p>
            With the learnings in our hand we did an other round of wireframing,
            we merged the elements of prevous designs that worked and threw out
            the ones that didn't.
          </p>
          <figure>
            <ProjectImage
              fluid={useAsset("kinjanav/sketches.jpg")}
              mask={"2"}
            />
            <figcaption>Some of our sketches from the second round</figcaption>
          </figure>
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
          <h3>5. Implement</h3>
          <p>
            Turns out many people find the black network bar useful. A/B
            Experiment with removing the black network navigation bar: a drop in
            network navigation clicks, backlash from readers. V2: Keeping the
            bar but removing the dropdown: smaller drop, decided it's worth it,
            because the dropdown isn't the experience we want to give for
            browsing our sites.
          </p>
          <figure>
            <CompareImages
              leftSrc="kinjanav/homepage-after.jpg"
              rightSrc="kinjanav/homepage-before.jpg"
              mask={"1"}
            />
            <figcaption>
              <a href="https://gizmodo.com/">Site home page</a> before (right)
              and after (left). Slide to compare.
            </figcaption>
          </figure>
          <figure>
            <CompareImages
              leftSrc="kinjanav/vertical-after.jpg"
              rightSrc="kinjanav/vertical-before.jpg"
              mask={"3"}
            />
            <figcaption>
              <a href="https://earther.gizmodo.com/">Section home page</a>{" "}
              before (right) and after (left). Slide to compare.
            </figcaption>
          </figure>
          <figure>
            <CompareImages
              leftSrc="kinjanav/article-after.jpg"
              rightSrc="kinjanav/article-before.jpg"
              mask={"5"}
            />
            <figcaption>
              <a href="https://jezebel.com/">Mobile story page</a> before
              (right) and after (left). Slide to compare.
            </figcaption>
          </figure>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/explore.jpg")} mask={"4"} />
            <figcaption>The new network navigation.</figcaption>
          </figure>
          <h2>Outcomes</h2>
          <p>
            A/B test: "the new nav performed better or the same as what we have"
            "Moving the search and profile menu out of the black network
            navigation bar improved CTR" "Nav CTR improved or stayed the same on
            the frontpage and permalink."
          </p>
          <p>
            We started working on the project in November 2018 and released the
            new nav for 100% of our users in May 2019.
          </p>
        </ProjectMain>
        <ProjectInfo>
          <section>
            <h4>Client</h4>
            <p>
              <a href="https://www.kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h4>Year</h4>
            <p>2018-19</p>
          </section>
          <section>
            <h4>Scope</h4>
            <p>Navigation redesign</p>
          </section>
          <section>
            <h4>My role</h4>
            <ul>
              <li>UX design</li>
              <li>User testing</li>
              <li>Front-end development</li>
            </ul>
          </section>
          <section>
            <h4>Tools</h4>
            <ul>
              <li>Design sprint</li>
              <li>Pingpong</li>
              <li>Sketch</li>
              <li>Invision</li>
            </ul>
          </section>
        </ProjectInfo>
      </ProjectSection>
      <Nav next="/kds" />
    </Root>
  )
}
