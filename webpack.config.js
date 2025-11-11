const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = (env, argv) => {
  const isProd = argv.mode === "production";

  return {
    entry: {
      index: "./src/index.ts",
      contact: "./src/contact.ts",
    },
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: isProd
        ? "assets/js/[name].[contenthash].js"
        : "assets/js/[name].js",
      assetModuleFilename: "assets/[hash][ext][query]",
      clean: true,
    },
    stats: {
      all: false, // disable all logs
      errors: true, // only show errors
      warnings: false, // hide warnings
    },
    performance:
      process.env.NODE_ENV === "production"
        ? { hints: "warning" } // or 'error'
        : { hints: false },
    devtool: isProd ? "source-map" : "eval-cheap-module-source-map",
    resolve: {
      extensions: [".ts", ".tsx", ".js"],
    },
    module: {
      rules: [
        // TypeScript
        {
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
        // CSS
        {
          test: /\.css$/,
          use: [
            isProd ? MiniCssExtractPlugin.loader : "style-loader",
            {
              loader: "css-loader",
              options: { importLoaders: 1 },
            },
          ],
        },
        // Images & other assets (png/jpg/svg/etc.)
        {
          test: /\.(png|jpe?g|gif|svg|webp|ico)$/i,
          type: "asset/resource",
        },
        // Allow importing partial HTML (if you use it)
        {
          test: /\.html$/,
          loader: "html-loader",
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: "src/index.html",
        filename: "index.html",
        inject: "body",
        chunks: ["index"],
        minify: isProd
          ? { collapseWhitespace: true, removeComments: true }
          : false,
      }),
      new HtmlWebpackPlugin({
        template: "src/contact.html",
        filename: "contact.html",
        inject: "body",
        chunks: ["contact"],
        minify: isProd
          ? { collapseWhitespace: true, removeComments: true }
          : false,
      }),
      ...(isProd
        ? [
            new MiniCssExtractPlugin({
              filename: "assets/css/[name].[contenthash].css",
            }),
          ]
        : []),
    ],
    devServer: {
      static: { directory: path.join(__dirname, "src") },
      port: 5173,
      open: true,
      hot: true,
      historyApiFallback: true,
    },
    optimization: {
      runtimeChunk: "single",
    },
  };
};
