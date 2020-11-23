import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Img from "gatsby-image"
import Video from "../components/Video"
import {
  Hero,
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectInfo,
} from "../utils/projectCommon"
import useAsset from "../utils/useAsset"
import LinkArrow from "../../static/icon/linkArrow.svg"
import FourplusStarts from "../../static/indexhu/fourplusStarts.svg"
import ThreeplusStarts from "../../static/indexhu/threeplusStarts.svg"

const Rating = styled.strong`
  display: inline-block;

  ${media.smallUp`
    line-height: var(--xl);
  `}
  ${media.xSmallOnly`
    line-height: var(--xxl);
  `}
  svg {
    vertical-align: top;
    fill: var(--highlight);
  }
`

export default function Indexhu() {
  return (
    <Root>
      <SEO
        title={`Refreshing Index for iOS - Daniel Péger`}
        pathname={"indexhu"}
        image={"/indexhu/metas.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          Refreshing Index for iOS
        </ProjectTitle>
      </ProjectSection>
      <Hero mobile>
        <Video
          src={useAsset("indexhu/hero.mp4")}
          bgColor="#FC6900"
        />
      </Hero>
      <ProjectSection project>
        <ProjectMain>
          <Hero>
            <Video
              src={useAsset("indexhu/hero.mp4")}
              bgColor="#FC6900"
              mask={"3"}
            />
          </Hero>
          <p>
            <a href="https://index.hu/">Index.hu</a> is the highest-traffic
            online news outlet in Hungary. I spent 2 years at Index, working on
            user research, design, illustrations and motion graphics.
          </p>
          <p>
            I was part of a 3-person team restructuring and visually refreshing
            the Index iOS application in 2017. I was mainly responsible for
            research, information architecture and project management. The
            challenge was to make discovering and navigating a complex structure
            - publications, their sub-sections, content types (articles, videos,
            podcasts) and app functions (notifications, bookmarks, top charts) -
            simple and intuitive.
          </p>
          <p>
            We started by doing user interviews to map out personas, scenarios
            and journeys. Then based on our learnings we moved key screens out
            from a hamburger menu to a tab bar, relocated sections to their own
            menu and added icons to make them easily findable. We also converted
            some list to horizontal scroll views to separtate and compactize
            them, and redrawn a few components to better align them with the
            brand.
          </p>
          <p>
            We received a lot of positive reviews as a result, and increased our
            App Store rating from{" "}
            <Rating>
              3.7 <ThreeplusStarts />
            </Rating>{" "}
            to{" "}
            <Rating>
              4.6 <FourplusStarts />
            </Rating>
            .
          </p>
          <p>
            <a href="https://apps.apple.com/hu/app/index-for-iphone/id480103271">
              See Index for iOS in the App Store
            </a>
          </p>
        </ProjectMain>
        <ProjectInfo>
          <section>
            <h4>Client</h4>
            <p>
              <a href="https://index.hu/">Index.hu</a>
            </p>
          </section>
          <section>
            <h4>Year</h4>
            <p>2017</p>
          </section>
          <section>
            <h4>Scope</h4>
            <p>Native iOS app redesign</p>
          </section>
          <section>
            <h4>Role</h4>
            <ul>
              <li>UX Research</li>
              <li>Information architecture</li>
              <li>Project management</li>
            </ul>
          </section>
          <section>
            <h4>Tools</h4>
            <ul>
              <li>Sketch</li>
              <li>Origami Studio</li>
              <li>PaintCode</li>
            </ul>
          </section>
        </ProjectInfo>
      </ProjectSection>
      <Nav prev="/kds" next="/ccbp" />
    </Root>
  )
}
