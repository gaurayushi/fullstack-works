export const saveToken = (token, remember = false) => {
  if (!token) return;

  if (remember) {
    localStorage.setItem("token", token);
    sessionStorage.removeItem("token");
  } else {
    sessionStorage.setItem("token", token);
    localStorage.removeItem("token");
  }
};

export const getToken = () => {
  return sessionStorage.getItem("token") || localStorage.getItem("token");
};

export const removeToken = () => {
  sessionStorage.removeItem("token");
  localStorage.removeItem("token");
};

export const getUserFromToken = () => {
  const token = getToken();

  if (!token) return null;

  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};