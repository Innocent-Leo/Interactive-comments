import React, { useState } from "react";
import { FaPlus, FaMinus, FaReply, FaTrash, FaPen } from "react-icons/fa6";
import AddCommentForm from "../form/AddCommentForm";

const CommentCard = ({
  comment,
  parentId,
  currentUser,
  onVote,
  onReply,
  onDelete,
  onEdit,
  isReply = true,
}) => {
  const isOwnComment = comment.user.username === currentUser.username;

  const [showReply, setShowReply] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(comment.content);

  const [showDelete, setShowDelete] = useState(false);

  return (
    <div>
      <div className="mx-auto flex max-w-2xl gap-4 rounded-lg bg-white p-4">
        {/* Score section for large screens */}
        <div className="hidden h-23 w-10 flex-col items-center justify-between rounded-lg bg-gray-100 py-2 sm:flex">
          <button onClick={() => onVote(comment.id, "up")}>
            <FaPlus className="w-2.5 cursor-pointer text-pink-400 hover:text-purple-800" />
          </button>

          <span className="text-sm font-bold text-purple-800">
            {comment.score}
          </span>

          <button onClick={() => onVote(comment.id, "down")}>
            <FaMinus className="w-2.5 cursor-pointer text-pink-400 hover:text-purple-800" />
          </button>
        </div>

        {/* Content */}
        <div className="flex w-full flex-col gap-3">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img className="w-9" src={comment.user.image.webp} alt="avatar" />

              <span className="font-bold">{comment.user.username}</span>

              {isOwnComment && (
                <span className="rounded-xs bg-purple-800 px-2 pb-0.5 text-xs font-medium text-white">
                  you
                </span>
              )}

              <span className="text-sm text-gray-500">{comment.createdAt}</span>
            </div>

            {/* Reply button for large screens */}
            <div className="hidden sm:block">
              {isOwnComment ? (
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowDelete(true)}
                    className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-red-400 hover:opacity-50"
                  >
                    <FaTrash />
                    Delete
                  </button>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-purple-800 hover:opacity-50"
                  >
                    <FaPen />
                    Edit
                  </button>
                </div>
              ) : (
                <div className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-purple-800 hover:opacity-50">
                  <FaReply className="w-3" />
                  <button
                    onClick={() => setShowReply((prev) => !prev)}
                    className="cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Text */}
          {isEditing ? (
            <div className="flex flex-col gap-4">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                className="resize-none rounded-lg border border-gray-300 p-3 focus:ring-1 focus:ring-gray-800 focus:outline-none"
                rows={3}
              />

              <button
                onClick={() => {
                  onEdit(comment.id, editText);
                  setIsEditing(false);
                }}
                className="cursor-pointer self-end rounded-md bg-purple-600 px-4 py-2 text-sm font-semibold text-white uppercase hover:opacity-50"
              >
                update
              </button>
            </div>
          ) : (
            <p>
              {isReply && "replyingTo" in comment && (
                <span className="font-semibold text-purple-800">
                  @{comment.replyingTo}{" "}
                </span>
              )}
              {comment.content}
            </p>
          )}

          {/* Score and Reply button for small screens */}
          <div className="flex items-center justify-between sm:hidden">
            {/* Score section for small screens */}
            <div className="flex w-25 items-center justify-between rounded-lg bg-gray-100 px-4 py-2.5 sm:hidden">
              <button onClick={() => onVote(comment.id, "up")}>
                <FaPlus className="w-2.5 cursor-pointer text-pink-400 hover:text-purple-800" />
              </button>
              <span className="text-sm font-bold text-purple-800">
                {comment.score}
              </span>
              <button onClick={() => onVote(comment.id, "down")}>
                <FaMinus className="w-2.5 cursor-pointer text-pink-400 hover:text-purple-800" />
              </button>
            </div>

            {/* Reply button for small screens */}
            {isOwnComment ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowDelete(true)}
                  className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-red-400 hover:opacity-50"
                >
                  <FaTrash />
                  Delete
                </button>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-purple-800 hover:opacity-50"
                >
                  <FaPen />
                  Edit
                </button>
              </div>
            ) : (
              <div className="flex cursor-pointer items-center gap-1.5 text-sm font-bold text-purple-800 hover:opacity-50 sm:hidden">
                <FaReply className="w-3" />
                <button
                  onClick={() => setShowReply((prev) => !prev)}
                  className="cursor-pointer"
                >
                  Reply
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showReply && (
        <div className="mt-2">
          <AddCommentForm
            key={comment.id}
            title="reply"
            autoFocus={true}
            onSubmit={(content) => {
              onReply(parentId || comment.id, content, comment.user.username);
              setShowReply(false);
            }}
          />
        </div>
      )}

      {showDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="max-w-xs rounded-lg bg-white p-6">
            <h2 className="text-lg font-bold text-gray-700">Delete comment</h2>
            <p className="my-4 text-sm text-gray-500">
              Are you sure you want to delete this comment? This will remove the
              comment and can't be undone.
            </p>

            <div className="flex justify-between">
              <button
                onClick={() => setShowDelete(false)}
                className="cursor-pointer rounded-md bg-gray-500 px-6.5 py-2.5 text-xs font-bold text-white hover:opacity-50"
              >
                NO, CANCEL
              </button>

              <button
                onClick={() => {
                  onDelete(comment.id);
                  setShowDelete(false);
                }}
                className="cursor-pointer rounded-md bg-red-400 px-6.5 py-2.5 text-xs font-bold text-white hover:opacity-50"
              >
                YES, DELETE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentCard;
