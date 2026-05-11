const BASE = "http://localhost:3000";

export const getStatus = () => fetch(BASE + "/status").then(res => res.json());

export const payRent = () => fetch(BASE + "/pay", { method: "POST" });

export const cutSupply = () => fetch(BASE + "/cut", { method: "POST" });