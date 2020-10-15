import React from "react"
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
            The project was a team effort of 5 designers, we shared research,
            ideation, prototyping and testing tasks as much as possible. I
            designed one of the 3 concepts we tested, organized user tests,
            interviewed 5 participants, fit the winner concept into{" "}
            <Link to={"/kds"}>our design system</Link>, and implemented it in
            CSS.
          </p>
          <p>
            We started working on the project in November 2018 and released the
            new nav for 100% of our users in May 2019.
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
            and dot-voted on them. We decided to create 3 prototypes and
            user-test them against one another and our current nav as control.
          </p>
          <h3>3. Prototype</h3>
          <p>
            Next day I wrote the task scenarios the comparison would be based
            upon, using the user goals we collected earlier. We designed
            interactive proptotypes around the following tasks:
          </p>
          <ul>
            <li>What site are you on?</li>
            <li>How'd you go about finding out more about this site?</li>
            <li>
              How'd you go about finding an article you read here a few days
              ago?
            </li>
            <li>How'd you change your profile picture?</li>
            <li>How'd you check if there's a new video up?</li>
          </ul>
          <p>
            The ratio of mobile-desktop kinja users was around 50-50 at that
            point, so we created both mobile and desktop versions of each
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
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/scoring.png")} mask={"5"} />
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
          <LearningsTable />
          <h3>4. Do it all over again</h3>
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
