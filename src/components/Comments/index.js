import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import CommentItem from '../CommentItem'

import './index.css'

const initialContainerBackgroundClassNames = [
  'amber',
  'blue',
  'orange',
  'emerald',
  'teal',
  'red',
  'light-blue',
]

class Comments extends Component {
  state = {
    name: '',
    comment: '',
    commentsList: [],
  }

  onChangeName = event => {
    this.setState({name: event.target.value})
  }

  onChangeComment = event => {
    this.setState({comment: event.target.value})
  }

  onAddComment = event => {
    event.preventDefault()
    const {name, comment} = this.state

    if (name.trim() !== '' && comment.trim() !== '') {
      const initialClassName =
        initialContainerBackgroundClassNames[
          Math.floor(Math.random() * initialContainerBackgroundClassNames.length)
        ]

      const newComment = {
        id: uuidv4(),
        name,
        comment,
        date: new Date(),
        initialClassName,
        isLiked: false,
      }

      this.setState(prevState => ({
        commentsList: [...prevState.commentsList, newComment],
        name: '',
        comment: '',
      }))
    }
  }

  toggleLike = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.map(each => {
        if (each.id === id) {
          return {...each, isLiked: !each.isLiked}
        }
        return each
      }),
    }))
  }

  deleteComment = id => {
    this.setState(prevState => ({
      commentsList: prevState.commentsList.filter(each => each.id !== id),
    }))
  }

  render() {
    const {name, comment, commentsList} = this.state

    return (
      <div className="app-container">
        <div className="comments-container">
          <h1 className="main-heading">Comments</h1>
          <p className="description">Say Something about 4.0 Technologies</p>
          <form className="comment-form" onSubmit={this.onAddComment}>
            <input
              type="text"
              placeholder="Your Name"
              className="input"
              value={name}
              onChange={this.onChangeName}
            />
            <textarea
              placeholder="Your Comment"
              className="textarea"
              value={comment}
              onChange={this.onChangeComment}
            />
            <button type="submit" className="add-button">
              Add Comment
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/comments-app/comments-img.png"
            alt="comments"
            className="comments-img"
          />
          <hr className="separator" />
          <p className="comments-count">{commentsList.length} Comments</p>
          <ul className="comments-list">
            {commentsList.map(each => (
              <CommentItem
                key={each.id}
                commentDetails={each}
                toggleLike={this.toggleLike}
                deleteComment={this.deleteComment}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Comments
