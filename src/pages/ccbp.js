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

export default function CCBP() {
  return (
    <Root>
      <SEO
        title={`Organizing Creative Code Budapest - Daniel Péger`}
        pathname={"ccbp"}
        image={"/ccbpMetaImage.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://www.creativecodebudapest.com/">
            Organizing Creative Code Budapest <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="ccbp" loopVideo color="#195EB0"></Carousel>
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
            What I do to help is document and promote events, usually with
            photos. I'm proud of{" "}
            <a href="https://giphy.com/channel/creativecodebudapest?view=feed">
              this GIF series I made about our first meetup
            </a>{" "}
            for example.
          </p>
          <p>
            I also designed and built a gatsby site for the community: an online
            backlog of meetups, speakers and photos. Zoli Szalay is responsible
            for the hero sketch, he does{" "}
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
          <Nav prev="/indexhu" />
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://www.creativecodebudapest.com/">
                Creative Code Budapest
              </a>
            </p>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Meetup</li>
              <li>Website</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>
                <span>Organizing events</span>
              </li>
              <li>Photography</li>
              <li>Web design and development</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>Sketch</li>
              <li>React</li>
              <li>Gatsby</li>
              <li>Netlify</li>
              <li>Lightroom</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
    </Root>
  )
}

export const query = graphql`
  query {
    allFile(
      filter: { relativeDirectory: { eq: "onion" } }
      sort: { fields: childImageSharp___fluid___originalName }
    ) {
      edges {
        node {
          childImageSharp {
            fluid(maxWidth: 2000) {
              ...GatsbyImageSharpFluid
            }
          }
        }
      }
    }
  }
`
