import api from "../helpers/api.js";

export const redirectToTodoPage = async (navigate) => {
  try {
    const res = await api.get("/projects");
    const firstProject = res.data?.[0];

    if (firstProject?._id) {
      navigate(`/tasks/${firstProject._id}`, { replace: true });
      return;
    }
  } catch (error) {
    console.error("Failed to find todo page", error);
  }

  navigate("/dashboard", { replace: true });
};
