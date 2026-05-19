import { useEffect, useState } from "react"
import Form from "../features/participants/form/ParticipantsForm"
import type { User } from "../features/participants/types/participants.types"
import { useNavigate, useParams } from "react-router-dom"
import useParticipants from "../features/participants/hooks/useParticipants"
import { ROUTES } from "../shared/constants/routes"

const FormPage = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const { getById } = useParticipants()
    const [editingUser, setEditingUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(!!id)

    useEffect(() => {
        if (id !== undefined) {
            getById(Number(id))
                .then(setEditingUser)
                .finally(() => setLoading(false))
        } else {
            setEditingUser(null)
            setLoading(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id])

    const onSuccess = () => {
        navigate(ROUTES.ALL)
    }

    return (
        <div className="page-component-container">
            <div className="form-page-container">
                {
                    loading ?
                        (<p>Cargando...</p>)
                        :
                        (<Form
                            key={id ?? 'new'}
                            editingUser={editingUser}
                            onClearEditing={() => setEditingUser(null)}
                            onSuccess={onSuccess}
                        />)
                }
            </div>
        </div>
    )
}

export default FormPage