import api from "../utils/axios"

export const searchBlogs = (query) => {
  return api.get("/blogs", {
    params: {
      search: query,
      limit: 5,
      page: 1
    }
  })
}