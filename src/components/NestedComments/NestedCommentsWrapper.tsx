import React, { useState } from 'react'
import FormInput from '../Form/FormInput'
import Button from '../Button/Button'
import Comment from './Comment'
export type CommentType = {
  id: number;
  author: string;
  comment: string;
  timestamp: string;
  likes: number;
  replies: CommentType[];
};

type Props = {
  comments: CommentType[],
  addComments: (id: null | number, val: CommentType) => void;
  deleteComment: (id: number) => void;
  editComment: (id: number, val: string) => void;
}
const NestedCommentsWrapper = ({ comments, addComments, deleteComment, editComment }: Props) => {
  const [userComment, setUserComment] = useState("");
  const addCommment = () => {
    let newComment = {
      id: Date.now(),
      author: "Gaurav",
      comment: userComment,
      timestamp: Date.now().toString(),
      likes: 1,
      replies: []
    }
    addComments(null, newComment)
    setUserComment("")
  }
  const addReply = (id: number, reply: string) => {
    let newComment = {
      id: Date.now(),
      author: "Gaurav",
      comment: reply,
      timestamp: Date.now().toString(),
      likes: 1,
      replies: []
    }
    addComments(id, newComment)
  }

  return (
    <div>
      <h2>Comments:</h2>
      <div style={{ display: 'flex', gap: '16px' }}>
        <FormInput type='text' value={userComment} onChange={(val) => setUserComment(val)} placeholder='Comments here...' />
        <Button onClick={addCommment}>Add</Button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '5px' }}>
        {comments?.map((item) => {
          return (
            <Comment
              key={item.id}
              data={item}
              addReply={addReply}
              deleteComment={deleteComment}
              editComment={editComment}
            />
          )
        })}
      </div>
    </div>
  )
}

export default NestedCommentsWrapper