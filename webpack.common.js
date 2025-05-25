const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  entry: {
    index: "./src/index.js",
    main: "./src/main.js",
  },

  output: {
    filename: "[name].bundle.js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
  },  
  plugins: [
    new HtmlWebpackPlugin({
      filename: "index.html",
      template: "./src/template.html", 
      chunks: ["index"], 
    }), 

    // new HtmlWebpackPlugin({
    //   filename: "index.html",
    //   template: "./src/main.html",
    //   chunks: ["main"]  , // only include the main JS bundle
    // }),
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
      target: ["index.html"]
    },
    historyApiFallback: {
      index: "/index.html",
    },
    port: 8080, 
  },
};