module.exports = {
  plugins: [
    {
      resolve: "gatsby-plugin-react-svg",
      options: {
        rule: {
          exclude: /static\/highlight/ // See below to configure properly
        }
      }
    },
    `gatsby-plugin-styled-components`
  ]
}