// Write your code here.
import './index.css'

const TechnologyCardItem = props => {
  const {cardDetails} = props
  const {title, description, imgUrl, className} = cardDetails

  return (
    <li className={`${className} card-details-container`}>
      <h1 className="card-name"> {title} </h1>
      <p className="card-designation"> {description} </p>
      <div className="img-cntnr">
        <img src={imgUrl} className="avatar" alt={title} />
      </div>
    </li>
  )
}
export default TechnologyCardItem
