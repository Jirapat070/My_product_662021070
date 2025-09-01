
import authRoutes from "./routes/auth.js";

import productRoutes from "./routes/product.js";

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);
