import { useParams } from 'react-router-dom'

function CountryPage() {
  const { name } = useParams()

  return (
    <div className="country-page">
      <h1>Country: {name}</h1>
      <div className="country-details">
        Country Page
      </div>
    </div>
  )
}

export default CountryPage
