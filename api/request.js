import axios from "axios";

export default axios.create({
  baseURL:
    process.env.NODE_ENV === "production"
      ? "https://kschicken.co.nz/api"
      : "http://10.0.2.2:3001/api",
});
