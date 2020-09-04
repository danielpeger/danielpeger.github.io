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
import LinkArrow from "../assets/icon/linkArrow.svg"

const ForkCenter = styled.div`
  grid-row: span 2;
  display: flex;
  align-items: center;

  &::after {
    content: "";
    height: 0;
    width: 100%;
    border-top: 1px solid var(--black);
  }
`

const ForkTop = styled.div`
  display: flex;
  align-items: flex-end;

  &::after {
    content: "";
    height: calc(var(--m) / 2);
    width: 100%;
    border-top: 1px solid var(--black);
    border-left: 1px solid var(--black);
  }
`

const ForkBottom = styled.div`
  display: flex;
  align-items: flex-start;

  &::after {
    content: "";
    height: calc(var(--m) / 2);
    width: 100%;
    border-bottom: 1px solid var(--black);
    border-left: 1px solid var(--black);
  }
`

const ClickDataGrid = styled.div`
  display: grid;
  grid-template-columns: max-content 10px 10px max-content auto max-content;
  font-size: var(--xs);
  line-height: var(--m);
`

const Progress = styled.progress`
  width: 100%;
`
const Category = styled.div`
  grid-row: span 2;
  display: flex;
  align-items: center;
`
const SubCategory = styled.div``

const UserGoalHeading = styled.tr`
  &:not(:first-child) th {
    padding-top: var(--xs);
  }
`

const UserGoalRow = styled.tr`
  background-color: rgba(247, 223, 99, ${props => (props.value - 8) / 13});

  td {
    color: rgba(0, 0, 0, ${props => props.value / 21});
  }
`

const UserGoalTable = styled.table`
  th,
  td {
    font-size: var(--xs);
    line-height: var(--m);
  }

  td {
    padding: var(--4xs);
  }
`

export default function KinjaNav() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Navigation Coherent - Daniel PÃ©ger`}
        pathname={"kinjanav"}
        image={"/ccbpMetaImage.jpg"}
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
          <Img fluid={useAsset("ccbp/hero.jpg")} />
          <h2>Abstract</h2>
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
          <div>
            <h4>Network and section navigation click through rates</h4>
            <ClickDataGrid>
              <Category>Homepages</Category>
              <ForkCenter />
              <ForkTop />
              <SubCategory>Network nav</SubCategory>
              <Progress value="445" max="1000" />
              <div>4.45%</div>
              <ForkBottom />
              <SubCategory>Section nav</SubCategory>
              <Progress value="185" max="1000" />
              <div>1.85%</div>
              <Category>Article pages</Category>
              <ForkCenter />
              <ForkTop />
              <SubCategory>Network nav</SubCategory>
              <Progress value="118" max="1000" />
              <div>1.18%</div>
              <ForkBottom />
              <SubCategory>Section nav</SubCategory>
              <Progress value="101" max="1000" />
              <div>1.01%</div>
            </ClickDataGrid>
          </div>
          <p>
            We were surprised to learn that the network nav has higher usage
            than section navs, especially on homepages.
          </p>
          <p>
            We continued by listing user goals and ranking them in order of
            assumed importance - basing our assumptions on click data and
            previous qualitative research.
          </p>
          <UserGoalTable>
            <UserGoalHeading>
              <th colspan="2">As a user I want to ... using the kinja nav.</th>
            </UserGoalHeading>
            <UserGoalRow value="21">
              <td>know where I am</td>
              <td>21</td>
            </UserGoalRow>
            <UserGoalRow value="21">
              <td>go back to the front page, find more content</td>
              <td>21</td>
            </UserGoalRow>
            <UserGoalRow value="18">
              <td>
                quickly go to a section of the site I like
                (topic/tag/author/format/etc.)
              </td>
              <td>18</td>
            </UserGoalRow>
            <UserGoalRow value="17">
              <td>find out what this site is about</td>
              <td>17</td>
            </UserGoalRow>
            <UserGoalRow value="15">
              <td>
                access stuff in my profile: posts/comments I wrote/saved, change
                my pic
              </td>
              <td>16</td>
            </UserGoalRow>
            <UserGoalRow value="14">
              <td>know when someone replies to a comment I made</td>
              <td>14</td>
            </UserGoalRow>
            <UserGoalRow value="10">
              <td>find a specific post I read earlier </td>
              <td>10</td>
            </UserGoalRow>
            <UserGoalRow value="8">
              <td>
                log out, because I'm either on a shared computer, or I have
                multiple accounts
              </td>
              <td>8</td>
            </UserGoalRow>
            <UserGoalHeading>
              <th colspan="2">
                As an author I want to ... using the kinja nav.
              </th>
            </UserGoalHeading>
            <UserGoalRow value="17">
              <td>write a new post</td>
              <td>17</td>
            </UserGoalRow>
            <UserGoalRow value="17">
              <td>resume writing a post</td>
              <td>17</td>
            </UserGoalRow>
            <UserGoalRow value="12">
              <td>find and manage posts others wrote</td>
              <td>12</td>
            </UserGoalRow>
            <UserGoalRow value="12">
              <td>know if someone comments on my post</td>
              <td>12</td>
            </UserGoalRow>
            <UserGoalHeading>
              <th colspan="2">
                As an advertiser I want to ... using the kinja nav.
              </th>
            </UserGoalHeading>
            <UserGoalRow value="14">
              <td>check on my sponsored site</td>
              <td>14</td>
            </UserGoalRow>
            <UserGoalRow value="13">
              <td>check on my sponsored section</td>
              <td>13</td>
            </UserGoalRow>
            <UserGoalRow value="13">
              <td>check on my sponsored post</td>
              <td>13</td>
            </UserGoalRow>
          </UserGoalTable>
          <h3>First round of ideation</h3>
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
          <h4>Findings on the first round, grouped by user goals</h4>
          <table>
            <tr>
              <th>"Find what I'm looking for"</th>
            </tr>
            <tr>
              <td>Familiar beats bespoke when it comes to icons.</td>
              <td>
                {/* Illustration: familiar vs bespoke*/}- "Three lines means
                more..." - x% search task completion rate
                {/* Illustration: bespoke */}- "The explore button is really
                ambigous." - "I think the grid icpon would take me to more
                articles." - y% tesk completion rate
              </td>
            </tr>
            <tr>
              <th>"know where I am"</th>
            </tr>
            <tr>
              <td>A tab-bar like section nav helps establish hierarchy</td>
              <td>
                {/* Illustration: subnav */} "These are sections of the main
                site"
              </td>
            </tr>
            <tr>
              <td>
                <small>User goal: "find out what this site is about"</small>
                <span>Taglines help a lot</span>
              </td>
              <td>
                {/* Illustration: tagline next to logo, tegline next to menu item */}{" "}
                x out of 10 people referenced tagline when we asked them to
                describe the site or section.
              </td>
            </tr>
            <tr>
              <td>Our solutions to section branding don't work</td>
              <td>
                {/* Illustration: section banner */} When asked to describe the
                page almost all participant thought the full-bleed section
                header was an ad.
                {/* Illustration: section logo next to site logo */} "Oh I
                didn't notice the 'G'." "I thought Paleofuture was another
                blog."
              </td>
            </tr>
          </table>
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
          <h4>Findings of second round of testing</h4>
          <h2>Implementation and Outcomes</h2>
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
