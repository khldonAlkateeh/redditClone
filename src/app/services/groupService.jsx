export const getAllGroups = async (searchTerm, supabase) => {
  const { data, error } = await supabase
    .from("groups")
    .select("*")
    .ilike("name", `%${searchTerm}%`);
  if (error) throw error;
  return data;
};
