import app from "./app.js";
import { connectToDatabase } from "./DB/connection.js";
// connections and listeneres
const PORT = process.env.PORT || 5000;
connectToDatabase()
    .then(() => {
    app.listen(5000, () => console.log("Server open & Connected to Database 👍"));
})
    .catch((err) => console.log(err));
//# sourceMappingURL=index.js.map