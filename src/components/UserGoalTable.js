import React from "react"
import styled from "styled-components"

const UserGoalHeading = styled.tr`
  th:nth-child(2) {
    text-align: right;
  }

  &:not(:first-child) th {
    padding-top: var(--m);
  }
`

const UserGoalRow = styled.tr`
  background-color: rgba(247, 223, 99, ${props => (props.value - 8) / 13});

  td {
    color: rgba(0, 0, 0, ${props => props.value / 21});
  }

  td:nth-child(2) {
    text-align: right;
  }
`

const Table = styled.table`
  mask-image: url(${`/imagemasks/4.png`});
  mask-size: 100% 100%;

  th,
  td {
    font-size: var(--xs);
    line-height: var(--m);
  }

  td {
    padding: var(--3xs) var(--xs) var(--3xs) var(--3xs);
  }

  h4 {
    margin: 0 0 var(--4xs) 0;
    font-size: var(--xs);
    line-height: var(--m);
  }
`

export default function UserGoalTable() {
  return (
    <Table>
      <UserGoalHeading>
        <th>
          <h4>As a user I want to ... using the kinja nav.</h4>
        </th>
        <th>
          <h4>Votes</h4>
        </th>
      </UserGoalHeading>
      <UserGoalRow value="21">
        <td>know where I am</td>
        <td>21</td>
      </UserGoalRow>
      <UserGoalRow value="21">
        <td>go back to the front page, find more content</td>
        <td>21</td>
      </UserGoalRow>
      <UserGoalRow value="18">
        <td>
          quickly go to a section of the site I like
          (topic/tag/author/format/etc.)
        </td>
        <td>18</td>
      </UserGoalRow>
      <UserGoalRow value="17">
        <td>find out what this site is about</td>
        <td>17</td>
      </UserGoalRow>
      <UserGoalRow value="15">
        <td>
          access profile functions: posts/comments I wrote/saved, change my pic
        </td>
        <td>16</td>
      </UserGoalRow>
      <UserGoalRow value="14">
        <td>know when someone replies to a comment I made</td>
        <td>14</td>
      </UserGoalRow>
      <UserGoalRow value="10">
        <td>find a specific post I read earlier </td>
        <td>10</td>
      </UserGoalRow>
      <UserGoalRow value="8">
        <td>
          log out, because I'm either on a shared computer, or I have multiple
          accounts
        </td>
        <td>8</td>
      </UserGoalRow>
      <UserGoalHeading>
        <th>
          <h4>As an author I want to ... using the kinja nav.</h4>
        </th>
        <th>
          <h4>Votes</h4>
        </th>
      </UserGoalHeading>
      <UserGoalRow value="17">
        <td>write a new post</td>
        <td>17</td>
      </UserGoalRow>
      <UserGoalRow value="17">
        <td>resume writing a post</td>
        <td>17</td>
      </UserGoalRow>
      <UserGoalRow value="12">
        <td>find and manage posts others wrote</td>
        <td>12</td>
      </UserGoalRow>
      <UserGoalRow value="12">
        <td>know if someone comments on my post</td>
        <td>12</td>
      </UserGoalRow>
      <UserGoalHeading>
        <th>
          <h4>As an advertiser I want to ... using the kinja nav.</h4>
        </th>
        <th>
          <h4>Votes</h4>
        </th>
      </UserGoalHeading>
      <UserGoalRow value="14">
        <td>check on my sponsored site</td>
        <td>14</td>
      </UserGoalRow>
      <UserGoalRow value="13">
        <td>check on my sponsored section</td>
        <td>13</td>
      </UserGoalRow>
      <UserGoalRow value="13">
        <td>check on my sponsored post</td>
        <td>13</td>
      </UserGoalRow>
    </Table>
  )
}
