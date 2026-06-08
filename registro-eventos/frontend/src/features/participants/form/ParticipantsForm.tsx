import CustomInput from "../../../shared/ui/CustomInput"
import { countriesOptions, levelOptions, modOptions, technologiesOptions } from "../../../shared/constants/user.options"
import { useEffect, useRef, useState } from "react"
import type { Modalidad, Nivel, Pais, Tecnologias, User } from "../types/participants.types";
import Toast from "../../../shared/ui/Toast";
import useParticipants from "../hooks/useParticipants";

type FormProps = {
    editingUser?: User | null,
    onClearEditing: () => void
    onSuccess: () => void
}

interface FormData {
    nombre: string;
    email: string;
    edad: number;
    pais: string;
    modalidad: string;
    tecnologias: string[];
    nivel: string;
    aceptaTerminos: boolean;
}

const Form = ({ editingUser, onClearEditing, onSuccess }: FormProps) => {

    const { onAdd, onUpdate } = useParticipants()
    const inputNameRef = useRef<HTMLInputElement>(null);

    const [showToast, setShowToast] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState<FormData>({
        nombre: editingUser?.nombre ?? "",
        email: editingUser?.email ?? "",
        edad: editingUser?.edad ?? 0,
        pais: editingUser?.pais ?? "",
        modalidad: editingUser?.modalidad ?? "",
        tecnologias: editingUser?.tecnologias.filter(Boolean) as string[] ?? [],
        nivel: editingUser?.nivel ?? "",
        aceptaTerminos: editingUser?.aceptaTerminos ?? false
    })

    const [errors, setErrors] = useState({
        nombre: "",
        email: "",
        edad: "",
        pais: "",
        modalidad: "",
        tecnologias: "",
        nivel: "",
        aceptaTerminos: "",
    })


    useEffect(() => {
        if (inputNameRef?.current) {
            inputNameRef.current.focus()
        }
    }, [])

    const handleChange = (evt: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = evt.target;

        const newValue = type === "checkbox" ? (evt.target as HTMLInputElement).checked : value

        setFormData(prev => ({
            ...prev,
            [name]: newValue
        }));

        setErrors(prev => ({
            ...prev,
            [name]: validateField(name, newValue, formData)
        }))
    };

    const handleTechnologiesChange = (value: string, checked: boolean) => {
        setFormData((prev) => {
            let techs = prev.tecnologias;

            if (checked) {
                if (techs.includes(value)) return prev;

                if (techs.length < 3) {
                    techs = [...techs, value];
                } else {
                    techs = [...techs.slice(1), value];
                }
            } else {
                techs = techs.filter((tech) => tech !== value);
            }

            const updatedFormData = {
                ...prev,
                tecnologias: techs,
            };

            setErrors((prevErrors) => ({
                ...prevErrors,
                tecnologias: validateField(
                    "tecnologias",
                    "",
                    updatedFormData
                ),
            }));

            return updatedFormData;
        });
    };

    const validateField = (name: string, value: string | number | boolean, data?: typeof formData) => {
        switch (name) {
            case "nombre":
                if (typeof value === "string" && !value.trim()) return "Campo obligatorio";
                return ""
            case "email":
                if (typeof value === "string" && !value) return "El email es obligatorio";
                if (!/^\S+@\S+\.\S+$/.test(value as string)) return "Email inválido";
                return "";
            case "edad":
                if (Number(!value) || Number(value) <= 0) return "Edad inválida";
                return ""
            case "pais":
                if (!value) return "Seleccione un país"
                return ""
            case "modalidad":
                if (!value) return "Seleccione una modalidad"
                return ""
            case "tecnologias":
                if (!data || data.tecnologias.length === 0) return "Seleccione al menos una tecnología"
                return ""
            case "nivel":
                if (!value) return "Seleccione un nivel"
                return ""
            case "aceptaTerminos":
                if (!value) return "Debe aceptar los términos"
                return ""
            default:
                return "";
        }
    }

    const validateForm = () => {
        const newErrors: typeof errors = {
            nombre: validateField("nombre", formData.nombre),
            email: validateField("email", formData.email),
            edad: validateField("edad", formData.edad),
            pais: validateField("pais", formData.pais),
            modalidad: validateField("modalidad", formData.modalidad),
            tecnologias: validateField("tecnologias", "", formData),
            nivel: validateField("nivel", formData.nivel),
            aceptaTerminos: validateField("aceptaTerminos", formData.aceptaTerminos),
        }
        setErrors(newErrors)
        return Object.values(newErrors).every((err) => err === "")
    }

    const handleSubmit = async (evt: React.MouseEvent) => {
        evt.preventDefault()
        const isValid = validateForm();

        if (isValid) {
            if (editingUser) {
                onUpdate(editingUser.id, {
                    nombre: formData.nombre,
                    email: formData.email,
                    edad: Number(formData.edad),
                    pais: formData.pais as Pais,
                    modalidad: formData.modalidad as Modalidad,
                    tecnologias: formData.tecnologias as Tecnologias,
                    nivel: formData.nivel as Nivel,
                    aceptaTerminos: formData.aceptaTerminos
                })
            } else {
                onAdd({
                    ...formData,
                    edad: Number(formData.edad),
                    pais: formData.pais as Pais,
                    modalidad: formData.modalidad as Modalidad,
                    tecnologias: formData.tecnologias as Tecnologias,
                    nivel: formData.nivel as Nivel
                })
            }

            onClearEditing()
            setShowToast(true)
            setSuccess(true)

            setTimeout(() => {
                setShowToast(false)
            }, 3000)

            setFormData({
                nombre: "",
                email: "",
                edad: 0,
                pais: "",
                modalidad: "",
                tecnologias: [],
                nivel: "",
                aceptaTerminos: false
            })

            onSuccess()
        } else {
            setSuccess(false)
            setShowToast(true)

            setTimeout(() => {
                setShowToast(false)
            }, 3000)
        }
    }


    return (
        <div className="bg-lightGray rounded-xl shadow-lg sm:p-4 md:p-6 lg:p-8 w-full max-w-4xl" id="form-section" >
            {showToast && success && (
                <Toast
                    message={editingUser
                        ? "Participante actualizado con éxito"
                        : "Participante registrado con éxito"}
                    variant="success"
                    onClose={() => setShowToast(false)}
                />
            )}
            {(showToast && !success) && <Toast message="No se pudo completar el registro" variant="danger" onClose={() => setShowToast(false)} />}
            <h2 className="text-2xl font-bold mb-4 pl-4 pt-4 md:p-0 text-primaryDark">
                {editingUser ? "Editar participante" : "Registrarme"}
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
                <div className="md:col-span-1 lg:col-span-1">
                    <CustomInput inputRef={inputNameRef} id="nombre" label="Nombre" name="nombre" type="text" variant="primary" disabled={false} value={formData.nombre} onChange={handleChange} error={errors.nombre} />
                </div>

                <div className="md:col-span-1 lg:col-span-1">
                    <CustomInput id="email" label="Email" name="email" type="email" variant="primary" disabled={false} value={formData.email} onChange={handleChange} error={errors.email} />
                </div>

                <div className="md:col-span-1 lg:col-span-1">
                    <CustomInput id="edad" label="Edad" name="edad" type="number" variant="primary" disabled={false} value={formData.edad} onChange={handleChange} error={errors.edad} />
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                    <CustomInput id="pais" label="País" name="pais" type="select" variant="primary" options={countriesOptions} onChange={handleChange} value={formData.pais} error={errors.pais} />
                </div>

                <div className="md:col-span-2 lg:col-span-3" >
                    <h3 className="font-semibold text-lg mb-2 text-primaryDark">
                        Seleccionar modalidad:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full">
                        {modOptions.map((mod, key) => (
                            <div key={key} className="py-1.5 w-full" >
                                <CustomInput id={`modalidad-${mod}`} label={mod} name="modalidad" type="radio" variant="primary" onChange={handleChange} value={mod} checked={formData.modalidad === mod} />
                            </div>
                        ))}
                        {errors.modalidad && (<p className="text-sm text-error mt-1">{errors.modalidad}</p>)}
                    </div>
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                    <h3 className="font-semibold text-lg mb-2 text-primaryDark">
                        Seleccione sus tecnologías (máximo 3):
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 w-full">
                        {technologiesOptions.map((tech, key) => (
                            <div key={key} className="py-1.5">
                                <CustomInput
                                    id={`tec-${tech}`}
                                    label={tech}
                                    name="tecnologias"
                                    type="checkbox"
                                    variant="primary"
                                    value={tech}
                                    checked={formData.tecnologias.includes(tech)}
                                    onChange={((e) => handleTechnologiesChange(tech, e.target.checked))}
                                />
                            </div>
                        ))}
                        {errors.tecnologias && (<p className="text-sm text-error mt-1">{errors.tecnologias}</p>)}
                    </div>
                </div>

                <div className="md:col-span-2 lg:col-span-3">
                    <h3 className="font-semibold text-lg mb-4 text-primaryDark">
                        Nivel de experiencia:
                    </h3>
                    <CustomInput id="nivel" label="nivel" name="nivel" type="select" variant="primary" options={levelOptions} onChange={handleChange} value={formData.nivel} error={errors.nivel} />
                </div>

                <div className="md:col-span-2 lg:col-span-3 flex justify-start mt-2">
                    <CustomInput
                        id="aceptaTerminos"
                        label="Acepto los términos y condiciones del evento"
                        name="aceptaTerminos"
                        type="checkbox"
                        variant="primary"
                        value=""
                        checked={formData.aceptaTerminos}
                        onChange={handleChange}
                    />
                </div>
                {errors.aceptaTerminos && (<p className="text-sm text-error">{errors.aceptaTerminos}</p>)}

                <div className="md:col-span-2 lg:col-span-3 flex justify-center mt-4">
                    <button type="submit" onClick={(evt) => handleSubmit(evt)} className="btn bg-primary text-white">
                        Guardar
                    </button>
                </div>

            </form >
        </div >
    )
}

export default Form