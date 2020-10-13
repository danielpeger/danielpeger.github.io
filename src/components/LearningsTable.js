import React from "react"
import styled from "styled-components"
import Yep from "../../static/icon/yep.svg"
import Nope from "../../static/icon/nope.svg"
import Img from "gatsby-image"
import { ProjectImage, useAsset } from "../utils/projectCommon"

const LearningsTableElement = styled.table`
  tr {
    vertical-align: top;
  }

  td {
    line-height: var(--l);
    font-size: var(--s);

    div {
      margin-bottom: var(--4xs);
    }
  }

  tr:not(:first-child) td {
    padding-top: var(--s);
  }

  tr:not(:last-child) td {
    padding-bottom: var(--s);
    border-bottom: 1px solid var(--lightgray);
  }

  td:not(:last-child) {
    padding-right: var(--s);
  }

  td:last-child {
    width: 55%;
  }
`

export default function LearningsTable() {
  return (
    <LearningsTableElement>
      <tr>
        <td>
          <Yep />
        </td>
        <td>
          Keeping the site logo at consistent place across all pages helped
          orient people.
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
          On prototypes where a tagline was presented next to the logo, almost
          all participants referenced it when asked to describe the site.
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
          Section logos next to the site logos confused people when we asked
          them what site they're on.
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
          <Nope />
        </td>
        <td>
          We also tried branding sections with custom headers, but they were
          repeatedly confused for banner ads when we asked people to describe
          what they see on the screen.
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
          A tab-bar like section nav with exactly one active item helps orient
          people and establish hierarchy. "These are sections of the main site"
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
          Some of our bespoke icon and button label ideas confused people when
          we asked they were asked to navigate. "The explore button is really
          ambigous." "I think the grid icon would take me to more articles."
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
          However Kibbon, the prototype that only used familiar icons and labels
          achieved 100% completion rate on taks #3 and #4.
        </td>
        <td>
          <ProjectImage
            mask={"2"}
            fluid={useAsset("kinjanav/learnings-familiar.jpg")}
          />
        </td>
      </tr>
    </LearningsTableElement>
  )
}
