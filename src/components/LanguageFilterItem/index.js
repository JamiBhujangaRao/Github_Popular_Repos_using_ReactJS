import {Component} from 'react'
import './index.css'

class LanguageFilterItem extends Component {
  onClickedLanguage = () => {
    const {details, onChangeLanguage} = this.props
    const {id} = details
    onChangeLanguage(id)
  }

  render() {
    const {details, isActiveTab} = this.props
    const {language} = details
    const activeClassName = isActiveTab ? 'active' : ''
    return (
      <li className="list-item">
        <button
          className={`language-btn ${activeClassName}`}
          type="button"
          onClick={this.onClickedLanguage}
        >
          {language}
        </button>
      </li>
    )
  }
}

export default LanguageFilterItem
