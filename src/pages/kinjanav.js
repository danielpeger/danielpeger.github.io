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
} from "../utils/projectCommon"
import useAsset from "../utils/useAsset"
import ClickData from "../components/ClickData"
import UserGoalTable from "../components/UserGoalTable"
import CompareImages from "../components/CompareImages"
import LearningsTable from "../components/LearningsTable"
import OutcomeChart, { OutcomeChartSuccessRate } from "../components/OutcomeChart"
import Video from "../components/Video"

const TestList = styled.ol`
  padding: var(--s);
  background: var(--whitesmoke);
  mask-image: url(${`/imagemasks/3.png`});
  mask-size: 100% 100%;

  li,
  li::before {
    font-size: var(--s);
    line-height: var(--l);
  }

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
      <Nav next="/kds" />
      <ProjectSection project>
        <ProjectTitle>
          Making Kinja Navigation Coherent
        </ProjectTitle>
      </ProjectSection>
      <Hero mobile>
        <Video src={useAsset("kinjanav/hero.mp4")} bgColor="#b4cefa"/>
      </Hero>
      <ProjectSection project>
        <ProjectMain>
          <Hero>
            <Video src={useAsset("kinjanav/hero.mp4")} mask={"3"} bgColor="#b4cefa"/>
          </Hero>
          <p>
            In 2019 I was part of the team rethinking navigation on the{" "}
            <a href="https://kinja.com/">Kinja platform</a>. This is the story
            of how we used an iterative human-centered design process to make
            our content structure clearer, improve users' confidence navigating,
            and increase engagement metrics.
          </p>
          <h3>How it started</h3>
          <p>
            By 2019 Kinja had many page types, story formats and categorization
            pages, but navigation lagged behind. There was no consistent
            navigation component that'd follow you around and indicate where you
            are. <mark>The problem was people could easily get lost.</mark>{" "}
            Notice how navigation collapses on the example below : the section
            menu disappears, the logo changes and now links to the Muse front
            page. There's no obvious way to get back to the Jezebel front page.
          </p>
        </ProjectMain>
        <AsideBox mask={"1"}>
          <h4>About Kinja</h4>
          <p>
            {" "}
            <a href="https://kinja.com/">Kinja</a> is a CMS and publishing
            platform of G/O Media, powering sites like{" "}
            <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and more.
            Together these G/O brands reach around{" "}
            <em>100 million unique readers a month.</em>
          </p>
        </AsideBox>
        <ProjectMain>
          <figure>
            <Video src={useAsset("kinjanav/problem.mp4")} loop mask={"1"} />
            <figcaption>
              Problem: clicking on a Muse story on the Jezebel home page makes most of the nav disappear.
            </figcaption>
          </figure>
          <p>
            We knew many visitors bounce back and forth between front page and
            articles. We had a strong inclination we could make their experience
            better.
          </p>
          <p>
            Another hypothesis of ours was most of our readers have little sense
            of the hierarchy between our brands, and struggle to distinguish
            main sites from sections (eg. The Muse is a branded section of
            Jezebel). We wanted to fix that too.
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
          <h3>The team</h3>
          <p>
            The project was a team effort of 5 designers, 1 project manager and
            1 engineer. There were no strict roles inside the design team, we
            shared research, ideation, prototyping and testing tasks as much as
            possible. We were split between Europe and the US, so most work was
            done asynchronously.
          </p>
          <p>
            My role was designing one of our 3 candidate concepts, organizing
            user interviews, conducting 6 of them, analyzing another 6, fitting
            the winner concept into <Link to={"/kds"}>our design system</Link>,
            and helping implement it in CSS.
          </p>
          <h2>What we did</h2>
          <h3>1. Understand and empathize</h3>
          <p>
            We looked at quantitative data from sources we already had. We were
            surprised to learn that the network nav has higher usage than
            section navs, especially on homepages, even though the network nav
            is hidden on small screens.
          </p>
          <ClickData />
          <p>
            The primary targets of this project were readers, but we wanted to
            introduce improvements for editors and advertisers as well. We
            continued by listing user goals and ranking them in order of assumed
            importance - trying to base our assumptions on data and earlier
            qualitative research.
          </p>
          <UserGoalTable />
          <h3>2. Ideate</h3>
          <p>
            Then we did some competitor analysis, and shared our ideas in a
            remote whiteboarding session. We sketched out a couple of concepts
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
            Not one but three concepts got chosen. We wanted to compare them to
            get the best possible results.{" "}
            <mark>We realized we need qualitative testing</mark> to get what
            goes on inside people's heads when they navigate.
          </p>
          <h3>3. Prototype</h3>
          <p>
            I was tasked to write the task scenarios the comparison would be
            based on:
          </p>
          <TestList>
            <li>What site are you on?</li>
            <li>How'd you go about learning more about this site?</li>
            <li>
              How'd you go about finding an article you read here a few days
              ago?
            </li>
            <li>How'd you change your profile picture?</li>
            <li>How'd you check if there's a new video up?</li>
          </TestList>
          <p>
            We went on to convert our concepts into 3 interactive prototypes
            designed to accommodate the task scenarios. The ratio of
            mobile-desktop kinja users was around 50-50 at that point, so we
            decided to created both mobile and desktop versions of each
            prototype.
          </p>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/kibbon.jpg")} mask={"1"} />
            <figcaption>
              "Kibbon" uses a ribbon-like network nav to visualize hierarchy.
              This is the prototype I worked on.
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
          <h3>4. Test</h3>
          <p>
            This was the first time we heavily utilized qualitative user testing
            at Kinja. We had to lay out the foundations. We agreed on
            guidelines, wrote a test and analysis plan, perfected our interview
            skills with friends and wrote a recruitment screener.
          </p>
          <p>
            I managed the recruitment platform, and put together the scoring
            sheet we used to process data. Tasks were rated on a 3-step scale
            (success/mixed/fail), like this:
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
              Screen recordings from the first round of interviews (shared with
              participants consent)
            </figcaption>
          </figure>
          <h3>5. Analyze</h3>
          <p>
            We carefully watched back the recordings, rated tasks and took
            notes. No interviewer analyzed their own interview. In the end we
            had structured data (task completion rates) and a lot of
            unstructured notes and quotes from participants thinking aloud. We
            listed our conclusions and had a long meeting discussing what worked
            and what didn't.
          </p>
          <LearningsTable />
          <h3>6. Do it again</h3>
          <p>
            With the learnings in our hand we wanted to distill things down to a
            single prototype and test it. We sketched together again, choose a
            winner idea and made the prototype.
          </p>
          <p>
            We recruited 10 new testers and went through the same questions and
            tasks with them. The tests basically validated our designs this
            time. The second round prototype achieved a{" "}
            <mark>
              94.4 % task success rate, compared to a 72% average in round 1.
            </mark>{" "}
            We knew we have something we can implement with confidence.
          </p>
          <h3>7. Implement</h3>
          <p>
            We broke development down to phases and I started working with our
            engineer to build the layout and styles of the new components. We
            had the foundations of a design system in place, so we could use
            color, spacing and typography tokens, our layout grid and SVG
            components. Here's the Gizmodo homepage before and after the
            redesign.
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
          <p>
            We made frequently used features more accessible, added a tagline
            for first-time visitors, made the section nav work like a tab bar
            with a clearly indicated active item. We also made the nav more
            compact and moved content slightly higher up the page by shrinking
            the logo.
          </p>
          <figure>
            <CompareImages
              leftSrc="kinjanav/article-after.jpg"
              rightSrc="kinjanav/article-before.jpg"
              mask={"5"}
            />
            <figcaption>
              <a href="https://sports.theonion.com/mlb-hoping-to-boost-attendance-at-league-meetings-with-1830991212">
                Mobile story page
              </a>{" "}
              before (right) and after (left). Slide to compare.
            </figcaption>
          </figure>
          <p>
            On mobile the section nav overflows the screen and can be scrolled
            horizontally. The active item is always in view on page load.
          </p>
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
          <p>
            Branding sections was a clear editorial need. We still liked the
            idea of section headers, even though it performed poorly in round 1.
            We tried overlaying content on it so it looks more part of the site
            and less like an ad. It worked! In round 2{" "}
            <mark>
              all 10 test participants identified Gizmodo as the main site
            </mark>
            , and 9 understood Earther to be a section within Gizmodo.
          </p>
          <figure>
            <ProjectImage fluid={useAsset("kinjanav/explore.jpg")} mask={"4"} />
            <figcaption>The new Explore page.</figcaption>
          </figure>
          <p>
            The hamburger button leads to a brand new Explore page, where people
            can can see all sections and network sites with descriptions.
          </p>
          <p>
            With the Explore page we weren't sure we need the black network bar
            at the top. Historically it received a lot of clicks, but the
            Explore page might render it redundant. We ran an A/B test and
            removed the network bar for a small percentage of users. Feedback
            was overwhelming. Turns out, avid cross-site readers are quite
            attached to the network bar and use it frequently to jump between
            sites. We decided to keep it.
          </p>
          <h2>Outcomes</h2>
          <p>
            The new navigation was an improvement in experience, especially for
            newcomers. Tasks performed by test participants were 94.4% successful, compared to the 60% success rate we measured on the previous navigation.
          </p>
          <OutcomeChartSuccessRate />
          <p>
            Our data team A/B tested the new nav for 2 weeks to see how it affects business metrics. The result was, it
            performed better or the same as control. Moving the search and
            profile menu out of the black network bar increased their CTR by 10%
            and 14%. Section nav CTR improved slightly (by less than 1%) both on
            the front page and article pages.
          </p>
          <p>
            Most importantly, our overall engagement metrics showed some
            improvement too.
          </p>
          <OutcomeChart />
          <p>We released the new nav for 100% of our users in April 2019.</p>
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
            <p>2019</p>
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
