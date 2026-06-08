import CustomInput from "../../../shared/ui/CustomInput";
import type { SelectOption } from "../types/participants.types";
import CustomButton from '../../../shared/ui/Button';
import { useEffect, useRef } from "react";

const selectMod: SelectOption[] = [
    { label: "Todas", value: "Todas" },
    { label: "Presencial", value: "Presencial" },
    { label: "Remoto", value: "Remoto" },
    { label: "Híbrido", value: "Híbrido" }
]

const selectLevel: SelectOption[] = [
    { label: "Todos", value: "Todos" },
    { label: "Avanzado", value: "Avanzado" },
    { label: "Intermedio", value: "Intermedio" },
    { label: "Principiante", value: "Principiante" },
]


type FilterBarProps = {
    filters: { nombre: string, modalidad: string, nivel: string }
    onChange: (field: string, value: string) => void;
    setFilters: React.Dispatch<React.SetStateAction<{ nombre: string, modalidad: string, nivel: string }>>
}

const FilterBar = ({ filters, onChange, setFilters }: FilterBarProps) => {

    const filterRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        const handleSearch = (evt: KeyboardEvent) => {
            if ((evt.ctrlKey && evt.key == "f") && (filterRef?.current)) {
                evt.preventDefault();
                filterRef.current.focus()
            }
        }

        window.addEventListener("keydown", handleSearch)

        return () => window.removeEventListener("keydown", handleSearch)
    }, [])


    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 align-middle min-h-6 p-4 bg-lightGray rounded-lg">
            <h3 className="text-lg font-bold text-black m-0 p-0">Búsqueda</h3>

            <CustomInput
                inputRef={filterRef}
                id="filter_nombre"
                label="Nombre"
                name="nombre"
                value={filters.nombre}
                type="text"
                variant="primary"
                onChange={(evt) => onChange("nombre", evt.target.value)}
            />

            <CustomInput
                id="filter_mod"
                label="Modalidad"
                name="modalidad"
                value={filters.modalidad}
                type="select"
                options={selectMod}
                variant="primary"
                onChange={(evt) => onChange("modalidad", evt.target.value)}
            />

            <CustomInput
                id="filter_lvl"
                label="Nivel"
                name="nivel"
                value={filters.nivel}
                type="select"
                options={selectLevel}
                variant="primary"
                onChange={(evt) => onChange("nivel", evt.target.value)}
            />

            <CustomButton variant="primary" size="sm" onClick={() => setFilters({
                nombre: "",
                modalidad: "Todas",
                nivel: "Todos"
            })}>Limpiar filtros</CustomButton>

        </div>
    )
}

export default FilterBar