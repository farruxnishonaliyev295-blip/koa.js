const Koa = require("koa");
const bodyParser = require("koa-bodyparser");
const connectDB = require("./config/db");
const userRoutes = require("./routers/user.routes");

const app = new Koa();

connectDB();

app.use(bodyParser());

app.use(userRoutes.routes());
app.use(userRoutes.allowedMethods());

app.listen(3000, () => {
  console.log("Server running on 3000");
});