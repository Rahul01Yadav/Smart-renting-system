import axios from "axios";

const BASE_URL = "http://localhost:5000";


export const payRent = (id) => {
  return axios.post(`${BASE_URL}/control/pay/${id}`);
};


export const cutSupply = (id) => {
  return axios.post(`${BASE_URL}/control/cut/${id}`);
};

export const restoreSupply = (id) => {
  return axios.post(`${BASE_URL}/control/restore/${id}`);
};


export const toggleDemo = (id) =>
  axios.post(`${BASE_URL}/control/demo/${id}`);

export const extendDays = async (id, payload) => {
  return await axios.post(
    `${BASE_URL}/control/extend/${id}`,
    payload
  );
};