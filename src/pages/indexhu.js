import React from "react"
import styled from "styled-components"
import media from "../utils/media"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Button from "../components/Button"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"
import LinkArrow from "../../static/icon/linkArrow.svg"
import Mark from "../components/Mark"
import FourplusStarts from "../../static/fourplusStarts.svg"
import ThreeplusStarts from "../../static/threeplusStarts.svg"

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
      <SEO title={`Index for iOS - Daniel Péger`} pathname={"indexhu"} />
      <GlobalStyle />
      <Header />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://apps.apple.com/hu/app/index-for-iphone/id480103271">
            Index for iOS <LinkArrow css="margin-bottom: 4px;" />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="indexhu" color="#FC6900"></Carousel>
          <p>
            <a href="https://index.hu/">Index.hu</a> is the largest Hungarian
            online news publisher and one of the few mainstream sources still
            remaining independent from the government.
          </p>
          <p>
            I was part of a 3-person team restructuring and visually refreshing
            Index for iOS in 2017. I was mainly responsible for research,
            information architecture and project management. The challenge was
            to make discovering and navigating a complex structure -
            publications, their sub-sections, content types (articles, videos,
            podcasts) and app functions (notifications, bookmarks, top charts) -
            simple and intuitive.
          </p>
          <p>
            We started by doing user interviews to map out personas, scenarios
            and journeys. Then based on our learnings we moved key screens out
            from a hamburger menu to a tab bar, moved sections to their own
            menu, and added icons to make them easily findable. We also
            converted some list to horizontal scroll views to separtate and
            compactize them; and visually refreshed article elements to align
            them with the brand.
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
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://index.hu/">Index.hu</a>
            </p>
          </section>
          <section>
            <h3>Scope</h3>
            <p>Native iOS app redesign</p>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>UX Research</li>
              <li>Information architecture</li>
              <li>Project management</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>Sketch</li>
              <li>Origami Studio</li>
              <li>PaintCode</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
    </Root>
  )
}
