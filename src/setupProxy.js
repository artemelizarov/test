const proxy = require("http-proxy-middleware");

// Кабинет цифрового рубля ходит на относительный /rest-front.
// Адрес стенда задаётся при запуске: REST_FRONT_TARGET=https://host npm start
module.exports = function(app) {
  const target = process.env.REST_FRONT_TARGET;
  if (target) {
    app.use(proxy("/rest-front", { target, changeOrigin: true, secure: false }));
  }
};
