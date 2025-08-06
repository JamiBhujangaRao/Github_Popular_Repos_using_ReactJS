import {Component} from 'react'
import Loader from 'react-loader-spinner'
import LanguageFilterItem from '../LanguageFilterItem'
import RepositoryItem from '../RepositoryItem'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const languageFiltersData = [
  {id: 'ALL', language: 'All'},
  {id: 'JAVASCRIPT', language: 'Javascript'},
  {id: 'RUBY', language: 'Ruby'},
  {id: 'JAVA', language: 'Java'},
  {id: 'CSS', language: 'CSS'},
]
const statusList = {
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class GithubPopularRepos extends Component {
  state = {
    repositoriesList: [],
    activeLanguageFilterId: languageFiltersData[0].id,
    repositoryStatus: statusList.inProgress,
  }

  componentDidMount() {
    this.getRepositoryItems()
  }

  getLanguageFilter = () => {
    const {activeLanguageFilterId} = this.state
    return (
      <ul className="filters-container">
        {languageFiltersData.map(each => (
          <LanguageFilterItem
            details={each}
            key={each.id}
            onChangeLanguage={this.onChangeLanguage}
            isActiveTab={each.id === activeLanguageFilterId}
          />
        ))}
      </ul>
    )
  }

  getRepositoryItems = async () => {
    this.setState({repositoryStatus: statusList.inProgress})
    const {activeLanguageFilterId} = this.state
    const url = `https://apis.ccbp.in/popular-repos?${`language=${activeLanguageFilterId}`}`
    
    const response = await fetch(url)
    if (response.ok === true) {
      const structuredData = await response.json()
      console.log(structuredData)
      const date = structuredData.popular_repos.map(each => ({
        name: each.name,
        id: each.id,
        issuesCount: each.issues_count,
        forksCount: each.forks_count,
        starsCount: each.stars_count,
        avatarUrl: each.avatar_url,
      }))

      this.setState({
        repositoriesList: date,
        repositoryStatus: statusList.success,
      })
    } else {
      this.setState({
        repositoryStatus: statusList.failure,
      })
    }
  }

  onChangeLanguage = id => {
    this.setState({activeLanguageFilterId: id}, this.getRepositoryItems)
  }

  renderOnSuccess = () => {
    const {repositoriesList} = this.state
    return (
      <ul className="repository-container">
        {repositoriesList.map(each => (
          <RepositoryItem details={each} key={each.id} />
        ))}
      </ul>
    )
  }

  renderOnFailure = () => (
    <div className="failure-container">
      <img
        className="failure-image"
        alt="failure view"
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
      />
      <h1 className="failure-text">Something Went Wrong</h1>
    </div>
  )

  renderInProgress = () => (
    <div data-testid="loader">
      <Loader type="ThreeDots" color="#0284c7" height={80} width={80} />
    </div>
  )

  renderRepositorySection = () => {
    const {repositoryStatus} = this.state
    switch (repositoryStatus) {
      case statusList.inProgress:
        return this.renderInProgress()
      case statusList.success:
        return this.renderOnSuccess()
      case statusList.failure:
        return this.renderOnFailure()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="app-container">
        <h1 className="app-title">Popular</h1>
        {this.getLanguageFilter()}
        {this.renderRepositorySection()}
      </div>
    )
  }
}

export default GithubPopularRepos
