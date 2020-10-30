import React from "react"
import SEO from "../components/SEO"
import GlobalStyle, { Root } from "../components/GlobalStyle"
import Nav from "../components/Nav"
import Img from "gatsby-image"
import Video from "../components/Video"
import {
  ProjectSection,
  ProjectTitle,
  ProjectMain,
  ProjectInfo,
} from "../utils/projectCommon"
import useAsset from "../utils/useAsset"
import Mark from "../components/Mark"
import LinkArrow from "../../static/icon/linkArrow.svg"

export default function Frontpages() {
  return (
    <Root>
      <SEO
        title={`Making Kinja Front Pages Modular - Daniel PÃ©ger`}
        pathname={"frontpages"}
        image={"/frontpages/meta.jpg"}
      />
      <GlobalStyle />
      <Nav />
      <ProjectSection project>
        <ProjectTitle>
          <a href="https://www.theonion.com/">
            Making Kinja Front Pages Modular <LinkArrow />
          </a>
        </ProjectTitle>
        <ProjectMain>
          <Video src={useAsset("frontpages/hero.mp4")} bgColor="#029254" />
          <p>
            <a href="https://kinja.com/">Kinja</a> is the publishing platform
            powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a>,{" "}
            <a href="https://kotaku.com/">Kotaku</a>,{" "}
            <a href="https://www.avclub.com/">The A.V. Club</a> and 5 other
            sites. Together Kinja brands reach around{" "}
            <em>100 million unique readers a month.</em> Kinja started out in
            2004 as a blogging engine with reverse-chronological feeds. Today
            most publications on the platform have evolved from blogs to
            high-volume news publishers.
          </p>
          <p>
            As the sites grew they found the feed format limiting, saying their
            most important stories sank too quickly. Our challenge was to find a
            solution that allows them to highlight their best stories while
            keeping their workflows efficient. We ended up shipping{" "}
            <Mark background={"/highlight/onion.svg"}>
              a modular front page that supports a blend of manual and
              algorithmic curation,
            </Mark>{" "}
            alongside with a powerful editor interface. We launched the new page
            on The Onion in January 2020, and we're continuing to add it to
            other Kinja sites in the coming months.
          </p>
          <p>
            We wanted to make a platform-wide, reusable system. We started our
            process by interviewing all 10 editorial teams to prioritize
            solutions to common problems. Then we started working more closely
            with the Onion: we created 2 iterations of wireframes, and 1 final
            visual design. Our process was lean, we went from idea to first
            functional prototype in a single month, and to public release in 2
            months.
          </p>
          <p>
            Kinja started out as a simple CMS for Gawker blogs in 2013, but by
            2019
            <a href="https://kinja.com/">the sites</a> outgrew many of the
            platform's capabilities. Large editorial teams were{" "}
            <mark>
              stuck presenting their content in reverse-chronological feeds
            </mark>
            , a format which the volume and breadth of their output rendered
            ill-suited. I was part of a 6-person team tasked with reshaping
            Kinja's front page experience and curatorial workflow.
          </p>
          {/* picture of team */}
          <hr css="margin-bottom: var(--xl);" />
          <h2>Kinja overview</h2>
          <p>
            <a href="https://kinja.com/">Kinja</a> is the in-house publishing
            platform powering <a href="https://gizmodo.com/">Gizmodo</a>,{" "}
            <a href="https://www.theonion.com/">The Onion</a>,{" "}
            <a href="https://jezebel.com/">Jezebel</a> among 7 other sites.
            Together these outlets reach around{" "}
            <em>100 million unique readers a month.</em> From its conception
            through 2 major aquisitions (Univison 2016, Great Hill Partners
            2019) the company's goals and vision regarding the CMS it owns
            varied a lot, but actually implemented changes show clear direction
            in some aspects: the platform is moving away from the initial
            concept of an open, community-focused blogging app to focus on
            providing a home for more traditional, professional news publishing
            teams.
          </p>
          <h2>project problem, goal, desired outcome</h2>
          <p>
            I was part of a 5-person team in 2019 who laid out the foundation of
            an entireyl new front page and curation experience in our CMS,
            Kinja. As of June 2020 we launched the new page on The Onion, The A.
            V. Club, Deadspin and Gizmodo. This means our work is the first
            thing 70+ million readers see when they visit one of those sites.
            We're planning to launch it on even more G/O properties in the
            coming months.
          </p>
          <ul>
            <li>
              give editors the ability to curate and highlight their best work
            </li>
            <li>introduce more variety and brand voices</li>
            <li>make the page more browsable for readers</li>
          </ul>
          <h2>users</h2>
          <p>
            Although it affects all readers, we primarily targeted editors in
            this project. Their work is why the audience is there and should
            give them the fullest set of tools and felxibility to make decisions
            about how they want to commumnicate with readership. The catalyst of
            this project was also feedback and prior user research insight
            coming from editorial teams.
          </p>
          <h2>Roles</h2>
          <p>
            I worked with 2 other designers, 2 engineers and 1 project manager.
            I was responsible for the reader-facing UI, my collegue in Budapest
            was working on the curatorial UI, and our NY-based designer was
            handling research. My job was to translate ideas to visual designs,
            organize them into reusable components and implement them in React.
            The code I wrote mostly concerns layout and styles, data and
            interaction were handled by our engineers.
          </p>
          <h2>Constraints</h2>
          <p>
            The projects was shaped by external constraints. Managemnt had very
            specific ideas of how we should work and a strict time limit of 2
            months from discovery to first release. We started november 2019 and
            released the onion in january 2020. We had to change a significant
            portion of our process, we dind't have time to explore our ideas and
            we didn't do much validative testing, none at all with readers.
            Fortunately the problem and goals were well defined, we could use
            reader insights from previous projects, and we had access to talk to
            all internal stakeholders. I included this project in my portfolio
            despite the imperfect process, because I'm proud of the outcome
            given the circumstances and I'll explain what we would have done
            differently if we could.
            <h3>decisions we made bbeacouse of the conbstraints</h3>
            <ul>
              <li>keep exploratory research lean</li>
              <li>
                platform-wide template system instead of separate site redesigns
              </li>
              <li>
                prioritize solutions to common problems, tailor to site-specific
                needs later
              </li>
              <li>
                focus on foundations and maintainability. create something that
                can be built upon later.
              </li>
            </ul>
          </p>
          <h2>research, getting to know the problem</h2>{" "}
          <p>
            We had a previous project before that tried to solve this problem by
            introducing a configurable curation module to the top of front
            pages. This module allowed editors to pull out 1 to 5 stories from
            the feed. We started our reaserch by reviewing analytics data from
            this module.
          </p>
          <ul>
            <li>
              unsurprisingly, these stories received more clicks than any story
              in the feed
            </li>
            <li>
              out of 6 available layouts, 2 received 90% of the clicks. editors
              rarely changed layouts. {/* chart: most used module layouts */}
            </li>
            <li>80% of the actions performed were replacing a story</li>
            <li>
              it was over-complicated and had a lot of features editors weren't
              using. rare thumbanil change, virtualy no-one rearranged columns.{" "}
            </li>
          </ul>
          <p>
            We wanted to dig deeper into editorial needs and find out how they
            would present their content in an ideal world. Etele conducted
            interviews with 5 editors-in-chief to gather their input. The 5
            outlets most interested in a new front page were gizmodo, jalopnik,
            jezebel, the onion and lifehacker. Findings:
          </p>
          <ul>
            <li>the current curation module was not enough</li>
            <li>
              flexible thematic sections, pull together packages and sections in
              a way that is cohesive and intuitive for the reader
            </li>
            <li>
              different modes of story presentation: big thumbnail, small
              thumbanil, text-only
            </li>
            <li>
              ability to clearly distinguish distinguish different types of
              posts. the serious posts from the lighter fare.
            </li>
            <li>showcase more immediately what the site is best at</li>
            <li>Subheds</li>
            <li>keeping latest posts part of the page</li>
            <li>Concern about time to spend on curation </li>
            <li>
              {" "}
              they weren't using the 'headline' layout because it covered too
              much of the viewport. they wanted to have more than one story in
              initial view. a way to highlist a single cover story but still hav
              space for other stories in the initial view
            </li>
            <li>automating content when the team is out </li>
            <li>autoimatically feature top-performing stories</li>
          </ul>
          {/* grid/list of editorial goals illustrated */}
          <h3 centered>
            we decided not to conduct research with readers at that point.
            reader insights: prevous research: some people like the feed for its
            clarity some dislike it for being too loose, having to scroll too
            much. we knew we had to think about people who prefer feeds and
            there was no reason to remove the feed cpompletely. it's a matter of
            preference and we saw no reason not to keep it as an option.
          </h3>
          <p>
            <h2>goals and metrics after research</h2>
            answer key quiestions thta pave the road to implementation,
            parallellize tasks. dind't have time for ideation and exploration,
            we needed to gather the key decisions around making an
            minimal-effort solution.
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
            <h2>design decisions</h2>
            <ul>
              <li>
                Flexible Structures Component based system that can be leveraged
                in a wide array of combinations to customize based on site and
                reader need
              </li>
              <li>
                Modules with different visual hierarchy and density. Modules
                that work well both as heroes and thematic sections further down
                thae page.
              </li>
              <li>
                make a fully modular homepage or keep some of the previous one?
                insert blocks in the feed? move previous one to new page in nav.
                everything's a block. there's nothing on the frpontpage (beside
                navigation) that isn't part of the m odular system.
              </li>
              <li>
                flat component structure. will blocks have variations? areas
                within blocks? blocks that don't extend next to each other on
                the page? we examined these possibilities and while some of them
                seemed promising we said no to all of them because they wouldn't
                be worth the effort and technical complexity wouldn't pay off
                and they might compromise timeline.nope, keep the structure flat
              </li>
              <li>
                what features do we need ovsimplification, throwing out
                complicated unnecessary things: column reordering, layout
                settings within blocks
                {/* illustration: colnsolidating prev curation module to 2 layouts */}
              </li>
              <li>
                how do we add algorithmic content. sourcing, ordering. most
                recent, most popular, network roundup
              </li>
              <li>putting blocks side-by-side?</li>
              <li>
                how do we showcase video, commerce, splices, promoted? do they
                live in blocks or hava dedicated block? general and
                single-purpose blocks
                {/* illustrate generla vs single-purpose */}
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
              <li>
                atomic approach: typographic system, cards, block layouts
                {/* illustration: card layout, block layout docs */}
                variables: layout, size, imageposition. these variables
                frequently changed on different size screens. => keeping it dry:
                impelemnting styles using css mixins card
                {/* illustration: mixin slides i made as gif */}
              </li>
              <li>
                component architecture: standard-curation-block.js => passes
                rendering to the correct Layout component for the block layout
                components => only concern themselves with layout / css, render
                cards card.js => collects data from rendering context, passes
                rendering to the correct card: StaticCard, EditableCard,
                EmptyCard card components => render the cards themselves that
                are context-agnostic, very little css
              </li>
              <li>
                react context for passing down data. Since data needs to travel
                downwards through components a lot, we have a
                StandardBlockDataContext. Data gets passed in it at the top of
                the chain, and the Card component collects the necessary data
                from it. This way Layout components don’t need to concern
                themselves with data, and Card components don’t need to concern
                themselves with layout
              </li>
            </ul>{" "}
          </p>
          <p>
            <h2>validation</h2>
            Video walkthrough The Onion and The AVCLUB
          </p>
          <p>
            <h2>validation</h2>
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
        <ProjectInfo>
          <section>
            <h3>Client</h3>
            <p>
              <a href="https://kinja.com/">G/O Media</a>
            </p>
          </section>
          <section>
            <h3>Year</h3>
            <p>2019-</p>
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
        </ProjectInfo>
      </ProjectSection>
      <Nav next="/kds" />
    </Root>
  )
}
