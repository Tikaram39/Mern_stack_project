export const get_pagination = (total, current_page, limit) => {
  const total_pages = Math.ceil(total / limit); //5;
  return {
    page: current_page,
    next_page: total_pages > current_page ? current_page + 1 : null,
    prev_page: current_page > 1 ? current_page - 1 : null,
    has_next_page: total_pages > current_page ? true : false,
    has_prev_page: current_page > 1 ? true : false,
    total,
    total_pages,
  };
}