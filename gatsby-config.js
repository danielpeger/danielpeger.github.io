module.exports = {
  siteMetadata: {
    title: "Daniel Péger",
    description:
      "Dani is a product designer and developer from Budapest, currently working on kinja, previously index.hu and battlejungle.",
    url: "https://danielpeger.github.io",
    image: "/indexMeta.jpg",
  },
  plugins: [
    {
      resolve: "gatsby-plugin-react-svg",
      options: {
        rule: {
          exclude: /static\/highlight/, // See below to configure properly
        },
      },
    },
    `gatsby-plugin-styled-components`,
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-plugin-sharp`,
      options: {
        defaultQuality: 100,
      },
    },
    {
      resolve: `gatsby-transformer-sharp`,
      options: {
        defaultQuality: 100,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `static`,
        path: `${__dirname}/static`,
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Daniel Péger`,
        short_name: `Dani`,
        icon: `static/favicon.svg`,
        start_url: `/`,
        background_color: `#FFF`,
        theme_color: `#F7DF63`,
        display: `browser`,
      },
    },
    // {
    //   resolve: "@mkitio/gatsby-theme-password-protect",
    //   options: {
    //     password: "Savanyuribizli",
    //   },
    // },
  ],
}
