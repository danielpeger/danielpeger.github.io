import { useStaticQuery, graphql } from "gatsby"

const useAsset = (path, returnPublicUrl = false) => {
  const file = useStaticQuery(query).allFile.edges.find(edge =>
    edge.node.relativePath.includes(path)
  )
  if (file.node.childImageSharp && !returnPublicUrl) {
    return file.node.childImageSharp.fluid
  } else {
    return file.node.publicURL
  }
}

export default useAsset

const query = graphql`
  query {
    allFile {
      edges {
        node {
          relativePath
          publicURL
          childImageSharp {
            fluid(maxWidth: 900) {
              ...GatsbyImageSharpFluid_withWebp
            }
          }
        }
      }
    }
  }
`
