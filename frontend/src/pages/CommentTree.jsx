import React, { useState } from "react";
import api from "../api";

export default function CommentTree({ comments, blogId }) {
  return comments.map((c) => <CommentNode key={c._id} node={c} blogId={blogId} />);
}

function CommentNode({ node, blogId }) {
  const [reply, setReply] = useState("");
  const [showReplyInput, setShowReplyInput] = useState(false);

  const sendReply = async () => {
    await api.post(`/${blogId}/comment/${node._id}/reply`, {
      user: "Anonymous",
      comment: reply,
    });

    window.location.reload();
  };

  return (
    <div style={{ marginLeft: 20, borderLeft: "1px solid gray", paddingLeft: 10 }}>
      <p>
        <b>{node.user}</b>: {node.comment}
      </p>

      <button onClick={() => setShowReplyInput(!showReplyInput)}>Reply</button>

      {showReplyInput && (
        <div>
          <input placeholder="Reply..." onChange={(e) => setReply(e.target.value)} />
          <button onClick={sendReply}>Submit</button>
        </div>
      )}

      {node.replies?.length > 0 && (
        <CommentTree comments={node.replies} blogId={blogId} />
      )}
    </div>
  );
}
