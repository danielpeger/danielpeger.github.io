import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Header from "../components/Header"
import Button from "../components/Button"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  LinkArrowDesktop,
  LinkArrowMobile,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"
import Mark from "../components/Mark"

export default function Indexhu() {
  return (
    <Root>
      <SEO title={`Index for iOS - Dani Péger`} pathname={"indexhu"} />
      <GlobalStyle />
      <Header />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://apps.apple.com/hu/app/index-for-iphone/id480103271">
            Index for iOS <LinkArrowDesktop />
            <LinkArrowMobile />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="indexhu"></Carousel>
          <p>
            <a href="https://index.hu/">Index.hu</a> is the largest Hungarian
            online news publisher and one of the few mainstream sources still
            remaining independent from the government.
          </p>
          <p>
            I was part of a 3-person team restructuring and visually refreshing
            Index's iOS app in 2017. I was mainly responsible for project
            management and information architecture design. The challenge was to
            make discovering and navigating publications, their sub-sections,
            content types (articles, videos, podcasts) and app functions
            (notifications, bookmarks, top charts) simple and intuitive.
          </p>
          <p>
            We started by doing interviews to map out user journeys. Then based
            on our learnings we moved key screens out from a hamburger menu to a
            tab bar, moved sections to their own menu, and added icons to make
            them easily findable. We also converted some list to horizontal
            scroll views to separtate and compactize them; and visually
            refreshed article elements to align them with the brand.
          </p>
          <p>
            We recived tons of positive reviews as a result, and increased our
            App Store rating from 3.7 to 4.6.
          </p>
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <ul>
              <li>Index.hu</li>
            </ul>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Native iOS app redesign</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>Project management</li>
              <li>UX Research</li>
              <li>Information architecture</li>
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
