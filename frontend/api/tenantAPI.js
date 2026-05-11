import axios from "axios";

const BASE = "http://localhost:5000";


export const getTenantsByApartment = (id) => {
  return axios.get(`${BASE}/tenants/${id}`);
};


export const getTenants = () => {
  return axios.get(`${BASE}/tenants`);
};


export const getTenant = (id) => {
  return axios.get(`${BASE}/tenants/single/${id}`);
};


export const addTenant = (apartmentId, data) => {
  return axios.post(`${BASE}/tenants/${apartmentId}`, data);
};


export const deleteTenant = (id) => {
  return axios.delete(`${BASE}/tenants/${id}`);
};