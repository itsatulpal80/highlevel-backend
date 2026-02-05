import app from "./app";
import redis from "./config/redis"; // 🔥 IMPORTANT

const PORT = process.env.PORT || 5000;

// Redis import hi kaafi hai (connection auto ho jayega)
(async () => {
  try {
    await redis.ping();
    console.log("🚀 Redis ping success");
  } catch (err) {
    console.error("❌ Redis ping failed", err);
  }
})();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});