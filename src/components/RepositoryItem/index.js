import {Component} from 'react'
import './index.css'

class RepositoryItem extends Component {
  render() {
    const {details} = this.props
    const {name, issuesCount, forksCount, starsCount, avatarUrl} = details
    return (
      <li className="item-container">
        <img className="repo-avatar" alt={name} src={avatarUrl} />
        <h1 className="repo-name">{name}</h1>
        <div className="text-container">
          <div className="container">
            <img
              className="log-img"
              alt="stars"
              src="https://assets.ccbp.in/frontend/react-js/stars-count-img.png"
            />
            <p className="count">{`${starsCount} stars`}</p>
          </div>
          <div className="container">
            <img
              className="log-img"
              alt="forks"
              src="https://assets.ccbp.in/frontend/react-js/forks-count-img.png"
            />
            <p className="count">{`${forksCount} forks`}</p>
          </div>
          <div className="container">
            <img
              className="log-img"
              alt="open issues"
              src="https://assets.ccbp.in/frontend/react-js/issues-count-img.png"
            />
            <p className="count">{`${issuesCount} open issues`}</p>
          </div>
        </div>
      </li>
    )
  }
}

export default RepositoryItem
