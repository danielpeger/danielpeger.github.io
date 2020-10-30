import React from "react"
import styled, { css } from "styled-components"
import Yep from "../../static/icon/yep.svg"
import Nope from "../../static/icon/nope.svg"
import Img from "gatsby-image"
import { ProjectImage } from "../utils/projectCommon"
import useAsset from "../utils/useAsset"

const LearningsTableElement = styled.table`
  tr {
    vertical-align: top;
  }

  td {
    strong,
    span {
      display: block;
      margin-bottom: var(--3xs);
    }
  }

  tr:not(:first-child) td {
    padding-top: var(--l);
  }

  tr:not(:last-child) td {
    padding-bottom: var(--l);
    border-bottom: 1px solid var(--lightgray);
  }

  td:not(:last-child) {
    padding-right: var(--xs);
  }

  td:last-child {
    width: 55%;
  }
`

const Factor = styled.span`
  line-height: var(--l);
  font-size: var(--s);
  background: ${props =>
    props.negative ? "var(--palered)" : "var(--palegreen)"};
  padding: var(--3xs);

  ${props =>
    props.mask &&
    css`
      mask-image: url(${`/imagemasks/${props.mask}.png`});
      mask-size: 100% 100%;
    `}
`

export default function LearningsTable() {
  return (
    <LearningsTableElement>
      <tr>
        <td>
          <Nope />
        </td>
        <td>
          <strong>Mix site logos with section logos</strong>
          <Factor negative mask={"1"}>
            “I didn’t notice the G...I guess I thought it was connected to the
            other logo.”
          </Factor>
          <Factor negative mask={"2"}>
            “I thought Paleofuture was a new blog.”
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"3"}
            fluid={useAsset("kinjanav/learnings-verticallogo.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          <strong>Keep site logo consistent across pages</strong>
          <Factor mask={"3"}>
            Most participant said they'd click the top logo to find out more
            about the site.
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"1"}
            fluid={useAsset("kinjanav/learnings-logo.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          <strong>Taglines help newcomers</strong>
          <Factor mask={"4"}>
            People not familiar with Gizmodo or Paleofuture tended to reference
            the tagline when asked to describe the site.
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"2"}
            fluid={useAsset("kinjanav/learnings-tagline.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Nope />
        </td>
        <td>
          <strong>Branded section headers</strong>
          <Factor mask={"1"} negative>
            "This looks like an ad.”
          </Factor>
          <Factor mask={"5"} negative>
            "If paleofuture is the name of the article?”
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"4"}
            fluid={useAsset("kinjanav/learnings-verticalheaders.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          <strong>
            A tab-bar like section nav with strong accent on the active item
          </strong>
          <Factor mask={"2"}>"Paleofuture is a section of Gizmodo."</Factor>
        </td>
        <td>
          <ProjectImage
            mask={"5"}
            fluid={useAsset("kinjanav/learnings-tabbar.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Nope />
        </td>
        <td>
          <strong>Bespoke icons and labels</strong>
          <Factor mask={"3"} negative>
            "The explore button is really ambiguous."
          </Factor>
          <Factor mask={"4"} negative>
            "I think the grid icon would take me to more articles."
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"4"}
            fluid={useAsset("kinjanav/learnings-bespoke.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          <strong>Familiar icons and labels</strong>
          <Factor mask={"5"}>
            "Kibbon" achieved 100% completion rate on task #3 and #4.
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"2"}
            fluid={useAsset("kinjanav/learnings-familiar.jpg")}
          />
        </td>
      </tr>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          <strong>Network tiles are great for exploration</strong>
          <Factor mask={"2"}>
            "If you don't know what something is, you don't have to click on it
            to figure it out, you see it right there."
          </Factor>
        </td>
        <td>
          <ProjectImage
            mask={"2"}
            fluid={useAsset("kinjanav/learnings-magiccards.jpg")}
          />
        </td>
      </tr>
    </LearningsTableElement>
  )
}
