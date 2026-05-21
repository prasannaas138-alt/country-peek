import { useState, useEffect } from 'react'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const fetchCountries = async (query = '') => {
    setLoading(true)
    setError(null)

    try {
      let url = 'https://restcountries.com/v3.1/all'

      if (query) {
        url = `https://restcountries.com/v3.1/name/${query}`
      }

      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('Failed to fetch countries')
      }

      const data = await response.json()
      setCountries(data)
    } catch (err) {
      setError(err.message)
      setCountries([])
    } finally {
      setLoading(false)
    }
  }

  return { countries, loading, error, fetchCountries }
}
