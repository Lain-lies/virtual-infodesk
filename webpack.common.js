const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: {
    main: "./src/main.js",
  },

  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },  
  plugins: [
    // Main index page (will be index.html)
    // new HtmlWebpackPlugin({
    //   filename: "index.html",
    //   template: "./src/template.html", // or your index.html template
    //   chunks: ["main"], // only include the main JS bundle
    // }), 
    // main page (will be main.html)
    new HtmlWebpackPlugin({
      filename: "main.html",
      template: "./src/main.html",
      chunks: ["main"]  , // only include the main JS bundle
    }),
  ],

  module: {
    rules: [
      {
        test: /\.(?:js|mjs|cjs)$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: [["@babel/preset-env"]],
          },
        },
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.html$/i,
        loader: "html-loader",
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },

  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    open: {
      target: ["main.html"], // Open main.html in browser
    },
    historyApiFallback: {
      index: "/main.html", // Use main.html for client-side routing fallback
    },
    port: 8080, // Optional: specify a port
  },
};