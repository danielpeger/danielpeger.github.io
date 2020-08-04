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
          <p>
            Another hypothesis of ours was most of our readers have little sense
            of hierarchy and struggle to distingush main sites from sections.
          </p>
          <p>
            When we decided to redesign we primariliy targeted readers, but
            wanted to introduce improvements for editors and advertisers as
            well.
          </p>
          <p>
            To fix our problems we started by listing user goals and ranked them
            in order of assumed importance:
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

          <p>We also set out 3 business goals</p>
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
          <h2>Roles and team, my role</h2>
          <p>
            The project was a team effort of 5 designers, we researched,
            ideated, prototyped and tested together as much as possible.
          </p>
          <p>
            I interviewed 5 readers, created a comprehensive navigation concept,
            and helped polish the final product - both in design and in CSS.
          </p>
          <h2>Scope and constrainst</h2>
          <p></p>
          <h2>Process</h2>
          <p>
            Introducoing and building out the process of robust qualitative user
            reasecrh. We have no researchers before.
          </p>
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
            <p>2018</p>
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
