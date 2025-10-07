export const createVote = async (user_id, post_id, value, supabase) => {
  if (value == 0) {
    return await supabase
      .from("upvotes")
      .delete()
      .eq("user_id", user_id)
      .eq("post_id", post_id);
  } else {
    const { data, error } = await supabase
      .from("upvotes")
      .upsert({
        user_id,
        post_id,
        value,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

export const myVotes = async (user_id, post_id, supabase) => {
  const { data, error } = await supabase
    .from("upvotes")
    .select("*")
    .eq("user_id", user_id)
    .eq("post_id", post_id);
  if (error) throw error;
  return data;
};
