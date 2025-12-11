export function addReplyToComment(comments, commentId, reply) {
  for (let c of comments) {
    if (c._id.toString() === commentId) {
      c.replies.push(reply);
      return true;
    }

    if (c.replies && c.replies.length > 0) {
      const found = addReplyToComment(c.replies, commentId, reply);
      if (found) return true;
    }
  }
  return false;
}
