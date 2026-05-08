import React from "react";
import CommentCard from "./CommentCard";

const CommentThread = ({
  comment,
  parentId = null,
  currentUser,
  onVote,
  onReply,
  onEdit,
  onDelete,
  isReply = false,
}) => {
  return (
    <>
      <CommentCard
        comment={comment}
        parentId={parentId}
        currentUser={currentUser}
        onVote={onVote}
        isReply={isReply}
        onReply={onReply}
        onEdit={onEdit}
        onDelete={onDelete}
      />
      {comment.replies?.length > 0 && (
        <div className="space-y-4 border-l-2 border-gray-200 pl-4 sm:ml-8 sm:pl-8">
          {comment.replies.map((reply) => (
            <CommentThread
              key={reply.id}
              comment={reply}
              currentUser={currentUser}
              onVote={onVote}
              isReply={true}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default CommentThread;
