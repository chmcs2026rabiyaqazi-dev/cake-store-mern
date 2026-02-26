import axios from "axios";

const API = axios.create({
  baseURL: "https://cake-store-mern.onrender.com/api/cakes",
});

export default API;