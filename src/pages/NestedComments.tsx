import React, { useState } from 'react'
import NestedCommentsWrapper, { type CommentType } from '../components/NestedComments/NestedCommentsWrapper';

const commentsData = [
  {
    id: 1,
    author: "Gaurav",
    comment: "This is a great article on machine coding.",
    timestamp: "2026-01-10T10:15:00Z",
    likes: 12,
    replies: [
      {
        id: 2,
        author: "Amit",
        comment: "Totally agree! Very well explained.",
        timestamp: "2026-01-10T10:20:00Z",
        likes: 4,
        replies: [
          {
            id: 3,
            author: "Neha",
            comment: "Yes, especially the examples were helpful.",
            timestamp: "2026-01-10T10:25:00Z",
            likes: 2,
            replies: []
          }
        ]
      },
      {
        id: 4,
        author: "Rahul",
        comment: "Can you also cover performance optimizations?",
        timestamp: "2026-01-10T10:30:00Z",
        likes: 6,
        replies: []
      }
    ]
  },
  {
    id: 5,
    author: "Priya",
    comment: "I struggled with machine coding before this.",
    timestamp: "2026-01-11T08:10:00Z",
    likes: 9,
    replies: [
      {
        id: 6,
        author: "Karan",
        comment: "Same here, this structure makes it much easier.",
        timestamp: "2026-01-11T08:20:00Z",
        likes: 3,
        replies: [
          {
            id: 7,
            author: "Anjali",
            comment: "Practice really helps once the basics are clear.",
            timestamp: "2026-01-11T08:25:00Z",
            likes: 1,
            replies: [
              {
                id: 8,
                author: "Rohit",
                comment: "Absolutely! Consistency is the key.",
                timestamp: "2026-01-11T08:30:00Z",
                likes: 2,
                replies: []
              }
            ]
          }
        ]
      }
    ]
  }
];
const addReplyRecursive = (
  comments: CommentType[],
  parentId: number,
  newComment: CommentType
): CommentType[] => {
  return comments?.map((comment) => {
    if (comment.id == parentId) {
      return {
        ...comment,
        replies: [newComment, ...comment.replies]
      }
    }
    if (comment.replies?.length > 0) {
      return {
        ...comment,
        replies: addReplyRecursive(comment.replies, parentId, newComment)
      }
    }
    return comment
  })
};
const editCommentRecursive = (
  comments: CommentType[],
  commentId: number,
  updatedText: string
): CommentType[] => {
  return comments.map((comment) => {
    if (comment.id === commentId) {
      return {
        ...comment,
        comment: updatedText,
      };
    }

    if (comment.replies.length > 0) {
      return {
        ...comment,
        replies: editCommentRecursive(
          comment.replies,
          commentId,
          updatedText
        ),
      };
    }

    return comment;
  });
};

const deleteCommentRecursive = (
  comments: CommentType[],
  commentId: number
): CommentType[] => {
  return comments
    .filter((comment) => comment.id !== commentId)
    .map((comment) => {
      if (comment.replies.length > 0) {
        return {
          ...comment,
          replies: deleteCommentRecursive(
            comment.replies,
            commentId
          ),
        };
      }

      return comment;
    });
};


const NestedComments = () => {
  const [comments, setComments] = useState<CommentType[]>(commentsData)
  const addComments = (parentId: null | number, comment: CommentType) => {
    if (parentId == null) {
      setComments((prev) => {
        return [comment, ...prev]
      })
    } else {
      setComments(addReplyRecursive(comments, parentId, comment))
    }

  }
  const editComment = (id: number, text: string) => {
    setComments((prev) =>
      editCommentRecursive(prev, id, text)
    );
  };
  const deleteComment = (id: number) => {
    setComments((prev) =>
      deleteCommentRecursive(prev, id)
    );
  };


  return (
    <NestedCommentsWrapper
      comments={comments}
      addComments={addComments}
      deleteComment={deleteComment}
      editComment={editComment}
    />

  )
}

export default NestedComments
