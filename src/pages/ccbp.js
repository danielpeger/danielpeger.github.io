import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Img from "gatsby-image"
import {
  ProjectImage,
  Hero,
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectInfo,
} from "../utils/projectCommon"
import useAsset from "../utils/useAsset"
import LinkArrow from "../../static/icon/linkArrow.svg"

export default function CCBP() {
  return (
    <Root>
      <SEO
        title={`Organizing Creative Code Budapest - Daniel Péger`}
        pathname={"ccbp"}
        image={"/ccbp/meta.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          Organizing Creative Code Budapest
        </ProjectTitle>
      </ProjectSection>
      <Hero mobile>
        <ProjectImage fluid={useAsset("ccbp/hero.jpg")} />
      </Hero>
      <ProjectSection project>
        <ProjectMain>
          <Hero>
            <ProjectImage fluid={useAsset("ccbp/hero.jpg")} mask={"5"} />
          </Hero>
          <p>
            Creative Code Budapest is a local community of artists, techies and
            tinkerers. We organize{" "}
            <a href="https://www.meetup.com/Creative-Code-Budapest/">meetups</a>{" "}
            and publish an{" "}
            <a href="https://soundcloud.com/user-106163440/tracks">
              interview podcast
            </a>
            . Our team is a bunch of nice folks from Budapest, the head of the
            operation is the amazing{" "}
            <a href="https://www.rita.cloud/">Rita Eperjesi</a>.
          </p>
          <p>
            I designed and built a{" "}
            <a href="https://www.creativecodebudapest.com/">gatsby site</a> for
            the community: an online backlog of meetups, speakers and photos.
            Zoli Szalay is responsible for the hero sketch, he does{" "}
            <a href="https://www.instagram.com/INSgraphizm/">
              cool art in processing
            </a>
            . Check out the site at{" "}
            <a href="https://www.creativecodebudapest.com/">
              creativecodebudapest.com
            </a>{" "}
            and see the source{" "}
            <a href="https://github.com/danielpeger/creativecode-budapest">
              on github
            </a>
            .
          </p>
          <p>
            I also help documenting and promoting events, usually with photos.
            I'm proud of{" "}
            <a href="https://giphy.com/channel/creativecodebudapest?view=feed">
              this GIF series I made about our first meetup
            </a>{" "}
            for example.
          </p>
        </ProjectMain>
        <ProjectInfo>
          <section>
            <h4>Client</h4>
            <p>
              <a href="https://www.creativecodebudapest.com/">
                Creative Code Budapest
              </a>
            </p>
          </section>
          <section>
            <h4>Scope</h4>
            <ul>
              <li>Meetup</li>
              <li>Website</li>
            </ul>
          </section>
          <section>
            <h4>Role</h4>
            <ul>
              <li>
                <span>Organizing events</span>
              </li>
              <li>Photography</li>
              <li>Web design and development</li>
            </ul>
          </section>
          <section>
            <h4>Tools</h4>
            <ul>
              <li>Sketch</li>
              <li>React</li>
              <li>Gatsby</li>
              <li>Netlify</li>
              <li>Lightroom</li>
            </ul>
          </section>
        </ProjectInfo>
      </ProjectSection>
      <Nav prev="/indexhu" />
    </Root>
  )
}
