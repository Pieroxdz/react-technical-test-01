import { useEffect, useState } from 'react'
import './index.css'
const CAT_ENDPOINT_RANDOM_FACT = "https://catfact.ninja/fact";
// const CAT_ENDPOINT_IMAGE_URL = `https://cataas.com/cat/says/${threeFirstWord}?size=50&color=red&json=true`;
// const CAT_PREFIX_IMAGE_URL = "https://cataas.com"

function App() {
    const [fact, setFact] = useState("")
    const [imageUrl, setImageUrl] = useState("")

    useEffect(() => {
        fetch(CAT_ENDPOINT_RANDOM_FACT)
            .then(response => response.json())
            .then(data => {
                const { fact } = data
                setFact(fact)
            })
            .catch(error => console.error(error))
    }, [])

    useEffect(() => {
        if (!fact) return
        const threeFirstWord = fact.split(" ", 3).join(" ")
        fetch(`https://cataas.com/cat/says/${threeFirstWord}?size=50&color=red&json=true`)
            .then(res => res.json())
            .then(data => {
                const { url } = data
                setImageUrl(url)
            })
    }, [fact])

    return (
        <main>
            <h1>App de gatitos</h1>
            {
                fact && (
                    <p>{fact}</p>
                )
            }
            {
                imageUrl && (
                    <img src={imageUrl} alt={`Image extracted using the first three words for ${fact}`} />
                )
            }
        </main>
    )
}

export default App
