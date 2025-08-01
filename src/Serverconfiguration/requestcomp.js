import axios from "axios";

export const getRequest = async (baseUrl, endpoint) => {
  try {
    const response = await axios.get(`${baseUrl}/${endpoint}`);
    return response;
  } catch (error) {
    console.error("GET request error:", error);
    return null;
  }
};

export async function postRequest(url, controller, data, jwt) {
  if (jwt == null) {
    return await axios.post(url + controller, data, {
      headers: {
        "X-Special-Header": sessionStorage.getItem("jwt"),
      },
    });
  } else {
    return await axios.post(url + controller, data, jwt);
  }
}
export async function putRequest(url, controller, data) {
  return await axios.put(url + controller, data, {
    headers: {
      "X-Special-Header": sessionStorage.getItem("jwt"),
    },
  });
}
export async function deleteRequest(url, controller, data) {
  return await axios.delete(url + controller, data, {
    headers: {
      "X-Special-Header": sessionStorage.getItem("jwt"),
    },
  });
}
