import {formatDistanceToNow} from 'date-fns'
import './index.css'

const CommentItem = props => {
  const {commentDetails, toggleLike, deleteComment} = props
  const {
    id,
    name,
    comment,
    date,
    initialClassName,
    isLiked,
  } = commentDetails

  const initial = name ? name[0].toUpperCase() : ''

  const likeText = isLiked ? 'Liked' : 'Like'
  const likeImageUrl = isLiked
    ? 'https://assets.ccbp.in/frontend/react-js/comments-app/liked-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/comments-app/like-img.png'

  const commentTime = formatDistanceToNow(date)

  const onClickLike = () => {
    toggleLike(id)
  }

  const onClickDelete = () => {
    deleteComment(id)
  }

  return (
    <li className="comment-item">
      <div className="comment-header">
        <div className={`initial-container ${initialClassName}`}>
          <p className="initial">{initial}</p>
        </div>
        <div className="name-time-container">
          <p className="commenter-name">{name}</p>
          <p className="time">{commentTime} ago</p>
        </div>
      </div>
      <p className="comment-text">{comment}</p>
      <div className="comment-actions">
        <button type="button" className="like-button" onClick={onClickLike}>
          <img src={likeImageUrl} alt="like" className="action-icon" />
          {likeText}
        </button>
        <button
          type="button"
          className="delete-button"
          onClick={onClickDelete}
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/delete-img.png"
            alt="delete"
            className="action-icon"
          />
        </button>
      </div>
    </li>
  )
}

export default CommentItem
