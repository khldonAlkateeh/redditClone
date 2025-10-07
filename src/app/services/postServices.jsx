export const getAllPosts = async (supabase) => {
  return await supabase
    .from("posts")
    .select("*, upvotes(value.sum())")
    .throwOnError();
};

export const getPostById = async (postId, supabase) => {
  const { data, error } = await supabase
    .from("posts")
    .select("*, upvotes(value.sum())")
    .eq("id", postId)
    .single();

  if (error) {
    throw error;
  }
  return data;
};
// user:users!posts_user_id_fkey(*)

export const addNewPost = async (
  supabase,
  title,
  description,
  user_id,
  group_id
) => {
  const { data, error } = await supabase
    .from("posts")
    .insert({
      title,
      description,
      user_id,
      group_id,
    })
    .select()
    .single();
  if (error) throw error;
  return data;
};

export const deletePostById = async (postId, supabase) => {
  const { data, error } = await supabase
    .from("posts")
    .delete()
    .eq("id", postId)
    .select();

  if (error) throw error;

  return data;
};
