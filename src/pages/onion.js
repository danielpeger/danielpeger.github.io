import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root, H3 } from "../components/GlobalStyle"
import Header from "../components/Header"
import Carousel from "../components/Carousel"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectAside,
} from "../components/ProjectStyle"
import Mark from "../components/Mark"

export default function Onion() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Front Pages Modular - Daniel PÃ©ger`}
        pathname={"onion"}
        image={"/onionMetaImage.jpg"}
      />
      <GlobalStyle />
      <Header />
      <ProjectSection project>
        <ProjectTitle>Making Kinja Front Pages Modular</ProjectTitle>
        <ProjectMain>
          <Carousel assetFolder="onion" color="#029254"></Carousel>
          <p>
            Kinja started out as a simple blogging engine in 2013, but the sites
            it hosts outgrew its capabilities. In 2019 editorial teams were
            still{" "}
            <mark>stuck presenting content in reverse-chronological feeds</mark>
            , a format which the volume and breadth of their output have
            rendered ill-suited by then. That year I was part of a 6-person team
            tasked with reshaping Kinja's front page experience and curatorial
            workflow. Our challenge was to create a powerful solution, while
            keeping the essentialism and efficiency that define the platform.
          </p>
          <hr css="margin-bottom: var(--xl);" />
          <p>
            <h2>Kinja overview</h2>
            <p>
              From the early days of Gawker to G/O Media today the company's
              editorial teams and the content they produce changed
              significantly, but the platform they publish on lagged behind.
              From a quniqe, community focused platform it turned into
              professionally produced high-volume news publishers.{" "}
              <a href="https://kinja.com/">Kinja</a> is the publishing platform
              powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
              <a href="https://www.theonion.com/">The Onion</a>,{" "}
              <a href="https://jezebel.com/">Jezebel</a>, and 7 other sites.
              Together these outlets reach around{" "}
              <em>100 million unique readers a month.</em>
            </p>
          </p>
          <section>
            <h2>Problem</h2>
            <p>
              I was part of a 5-person team in 2019 who laid out the foundation
              of an entireyl new page type and curation experience in our CMS,
              Kinja. We built this page type explicitly intended to replace the
              prevous front pages and we already launched it on The Onion, The
              A. V. Club, Deadspin and Gizmodo. This means our work reaches
              around 100 million unique readers a month already, and we're
              planning to launch it on even more G/O properties in the coming
              months.
            </p>
            <p>users</p>
            {/* picture of people, team, bp office, onion editorial? */}
            <p>
              initial goals
              <ul>
                <li>
                  give editors the ability to curate and highlight their best
                  work
                </li>
                <li>make the page more browsable for readers</li>
                <li>introduce more variety and brand voices</li>
              </ul>
            </p>
            <p>
              <h2>Constraints The leanest redesign ever</h2>
              The projects was shaped mostly by external constraints. Managemnt
              had very specific ideas of how we should work and a strict time
              limit of 2 months from discovery to release. We had to change a
              significant portion of our process, we dind't have time to explore
              our ideas and we didn't do much validative testing, none at all
              with readers. Fortunately the problem and goals were well defined,
              we could use reader insights from previous projects, and we had
              access to talk to all internal stakeholders. I included this
              project in my portfolio despite the imperfect process, because I'm
              proud of the outcome given the circumstances and I'll explain what
              we would have done differently if we could.
              <h3>decisions we made bbeacouse of the conbstraints</h3>
              <ul>
                <li>keep research and ideation to minimum</li>
                <li>
                  platform-wide template system instead of separate site
                  redesigns
                </li>
                <li>
                  prioritize solutions to common problems, tailor to
                  site-specific needs later
                </li>
                <li>
                  focus on foundations and maintainability. create something
                  that can be built upon later.
                </li>
              </ul>
            </p>
            <p>
              my role: making final visual designs from mockups, applying design
              system, optimizing maintainability and reusable component
              structure.
            </p>
          </section>
          <p>
            <h2>research, getting to know the problem</h2> going to modular
            layout was pretty much a made editorial decision, according to their
            judgement it was better suited for the quantity of their content and
            how they want to present it. We had well defined goals and user
            insights form prevous projects. We knew we wanted to make a
            platfoprm-wide reusable system and we want to prioritize solutions
            to common editorial problems. Exploratory research: Etele
            interviewed all 10 editorial teams and the design team analyzed
            their input together.
            <H3 centered>
              reader insights: prevous research: some people like the feed for
              its clarity some dislike it for being too loose, having to scroll
              too much. we knew we had to think about people who prefer feeds
              and there was no reason to remove the feed cpompletely. it's a
              matter of preference and we saw no reason not to keep it as an
              option.
            </H3>
            <h3>editorial insights</h3>
            <ul>
              <li>previous curation module</li>
              <li>
                etele's interviews:
                <ul>
                  <li>
                    flexible thematic sections, pull together packages and
                    sections in a way that is cohesive and intuitive for the
                    reader
                  </li>
                  <li>
                    ability to clearly distinguish distinguish different types
                    of posts. the serious posts from the lighter fare.
                  </li>
                  <li>showcase more immediately what the site is best at</li>
                  <li>Subheds</li>
                  <li>keeping latest posts part of the page</li>
                  <li>Concern about time to spend on curation </li>
                  <li>
                    a way to highlist a single cover story but still hav space
                    for other stories in the initial view
                  </li>
                  <li>automating content when the team is out </li>
                  <li>autoimatically feature top-performing stories</li>
                </ul>
              </li>
              <li>
                most used module layouts, editorial click event tracking for 2
                weeks
              </li>
            </ul>
            {/* grid of user goals illustrated */}
          </p>
          <p>
            <h2>goals and metrics after research</h2>
          </p>
          <p>
            <h2>design process</h2>
            <ul>
              <li>
                wireframe 5 sites: gizmodo, jalopnik, jezebel, the onion and
                lifehacker and validate with the edit team
              </li>
              <li>reduce block ideas to the minimum common set</li>
              <li>start iomplementation</li>
              <li>work out architecture, typography, responsive design</li>
              <li>
                simultaniously design the simplest editor interface we can think
                of
              </li>
            </ul>
            dind't have time for ideation and exploration, we needed to gather
            the key decisions around making an minimal-effort solution -keeping
            the old curation module or write a new one?
            <ul>
              <li>
                make a fully modular homepage or keep some of the previous one?
                move previous one to new page in nav. everything's a block.
                there's nothing on the frpontpage (beside navigation) that isn't
                part of the m odular system.
              </li>
              <li>
                will blocks have layout variations? nope, keep the structure
                flat
              </li>
              <li>
                what features do we need ovsimplification, throwing out
                complicated unnecessary things: column reordering, layout
                settings within blocks
                {/* illustration: colnsolidating prev curation module to 2 layouts */}
              </li>
              <li>how do we add algorithmic content</li>
              <li>putting blocks side-by-side?</li>
              <li>
                how do we showcase video, commerce, splices, promoted? do they
                live in blocks or hava dedicated block? general and
                single-purpose blocks
              </li>
              <li>
                <h2>editor interface decisions</h2>
                In estimated order of frequency: As an editor, I want to replace
                an article on the homepage, because it’s getting old because an
                important article just got published The above account for more
                than 80% of the actions performed. As an editor, I want to move
                an article into a less prominent position, because I want to add
                a new article in its original spot This accounts for an
                additional 10% of the actions. Further, rare actions: As an
                editor, I want to change an article’s headline on the homepage
                because the original headline is too long because the original
                headline is not clickable enough As an editor, I want to change
                an article’s excerpt on the homepage, because i have an idea
                that works better as a teaser As an editor, I want to change the
                layout of a curation module on the homepage because we have more
                articles than what we have space for in the current layout
                because we have less articles than what would fill the current
                layout As an editor, I want to change the order of columns in a
                curation module on the homepage because i want to change the
                order of articles to give something more/less attention because
                I want to mix up the layout and have the homepage feel new
              </li>
              <li>Where do ads live? </li>
              <li>commerce</li>
              <li>splicing</li>
              {/* design explorations/mocks thatr didn't make it: alt aspect ratios, multi-thumb cards */}
              <li>live event coverage</li>
              <li>blocks with descriptions</li>
              <li>card metadata</li>
            </ul>
          </p>
          <p>
            <h2>imeplementation decisions</h2>
            <ul>
              <li>
                we’re facing the decision of updating the current curation
                module with some additional functionality like the ability to
                include multiple copies on a page, or creating a new curation
                module from scratch. re-implement curation block:
                simplifications in design allowed us to re-base our technical
                implementation on simpler foundations and therefore create a
                more easily maintanable system. prevously stored curation module
                layout data in a complex json format keeping layout data static,
                in block component as css, since its unique to each block and
                non-editable. A flat layout structure: a layout doesn’t have
                variations, just a set number of slots in a predetermined
                arrangement.
              </li>
              <li>keeping it dry using css mixins</li>
              <li>
                atomic approach: typographic system, cards, block layouts
                {/* illustration: card layout, block layout docs */}
              </li>
            </ul>{" "}
          </p>
          <p>
            <h2>validation and launch</h2>
          </p>
          <p>
            <h2>outcomes</h2>
            <strong>Pageviews/session</strong> and{" "}
            <strong>time spent on page</strong> increased somewhat after
            release. Also, despite the new page packing more functionality than
            the previous one, <strong>page performance </strong>
            metrics improved 30-50%, sparing readers hundreds of hours of load
            time every day. Qualitative feedback was mostly positive from
            editorial and readership. We received comments like:{" "}
            <em>
              "The aesthetic more closely mirrors what we're parodying", "It
              gives us much more control", "It feels more browsable", "I get
              more headlines in fewer scrolls".
            </em>
            we expected negativity in comment sections from people who prefered
            the feed format, but most of the people complaining actually thanked
            us for keeping 'Latest' as an option.
          </p>
          <p>
            <h3>thing we should've done differently</h3>
            <ul>
              <li>communication with sales</li>
              <li>commerce, splicing concept</li>
              <li>validative user testing</li>
            </ul>
          </p>
          <p>
            and finally here's the picture of the horse, our spirit animal who
            guided us through the process. long live the picture of the horse.
          </p>
          <p>
            <a href="https://www.theonion.com/">
              See the live Onion front page here
            </a>
          </p>
        </ProjectMain>
        <ProjectAside>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h3>Scope</h3>
            <ul>
              <li>Page redesign</li>
              <li>Page editor interface</li>
            </ul>
          </section>
          <section>
            <h3>Role</h3>
            <ul>
              <li>Layout design</li>
              <li>Development</li>
            </ul>
          </section>
          <section>
            <h3>Tools</h3>
            <ul>
              <li>Sketch</li>
              <li>React</li>
              <li>Styled-components</li>
              <li>Storybook</li>
            </ul>
          </section>
        </ProjectAside>
      </ProjectSection>
    </Root>
  )
}
