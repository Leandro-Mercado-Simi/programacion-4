import { useEffect } from "react"
import Header from "../widgets/header/Header"
import useParticipants from "../features/participants/hooks/useParticipants"

const HomePage = () => {

    const { getAll } = useParticipants()

    useEffect(() => {
        getAll()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return (
        <div className="page-component-container" >
            <Header />
        </div>
    )
}

export default HomePage