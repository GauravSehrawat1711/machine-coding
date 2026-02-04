import { useState } from 'react';
import type { CommentType } from './NestedCommentsWrapper';
import FormInput from '../Form/FormInput';
import Button from '../Button/Button';

type Props = {
  data: CommentType;
  addReply: (id: number, reply: string) => void;
  deleteComment: (id: number) => void;
  editComment: (id: number, val: string) => void;
};

const Comment = ({ data, addReply, deleteComment, editComment }: Props) => {
  const [reply, setReply] = useState('');
  const [showReply, setShowReply] = useState(false);
  const [expand, setExpand] = useState(false);
  const [edit, setEditComment] = useState("")
  const [showEdit, setShowEdit] = useState(false)

  const replyComment = (id: number) => {
    addReply(id, reply)
    setReply('');
    setShowReply(false);

  };
  const editCommentData = (id: number, updateText: string) => {
    editComment(id, updateText)
    setEditComment("")
    setShowEdit(false)
  }
  const handleEdit = () => {
    setShowEdit(prev => !prev)
    setEditComment(data.comment)
  }

  return (
    <div style={styles.wrapper}>
      {!showEdit && <p style={styles.comment}>{data.comment}</p>}
      {showEdit &&
        <>
          <FormInput
            type="text"
            value={edit}
            onChange={setEditComment}
            placeholder="Edit here..."
          />
          <Button
            size="sm"
            variant="primary"
            onClick={() => editCommentData(data.id, edit)}
          >
            Update
          </Button>
        </>


      }

      <div style={styles.meta}>
        <span>{data.author}</span>
        <span>{data.timestamp}</span>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setShowReply((v) => !v)}
        >
          Reply
        </Button>
        <Button
          size="sm"
          variant="danger"
          onClick={() => deleteComment(data.id)}
        >
          Delete
        </Button>
        <Button
          size="sm"
          variant="primary"
          onClick={handleEdit}
        >
          Edit
        </Button>
        {data.replies.length > 0 && (<Button size="sm" onClick={() => setExpand((v) => !v)}>
          See all replies
        </Button>)}
      </div>

      {showReply && (
        <div style={styles.replyBox}>
          <FormInput
            type="text"
            value={reply}
            onChange={setReply}
            placeholder="Reply here..."
          />
          <Button size="sm" onClick={() => replyComment(data.id)}>
            Reply
          </Button>
        </div>
      )}

      {expand && data.replies.length > 0 && (
        <div style={styles.children}>
          {data.replies.map((reply) => (
            <Comment
              key={reply.id}
              data={reply}
              addReply={addReply}
              deleteComment={deleteComment}
              editComment={editComment}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Comment;
const styles = {
  wrapper: {
    borderLeft: '2px solid #e5e7eb',
    marginLeft: '12px',
    paddingLeft: '12px',
    marginTop: '12px',
  },
  comment: {
    background: '#e0f2fe',
    padding: '8px',
    borderRadius: '6px',
    margin: 0,
  },
  meta: {
    display: 'flex',
    gap: '12px',
    fontSize: '12px',
    margin: '6px 0',
  },
  replyBox: {
    display: 'flex',
    gap: '8px',
    marginTop: '8px',
  },
  children: {
    marginTop: '12px',
  },
};
