import { createContext, useContext } from "react"

type HideSidebar = {
    value: boolean,
    setValue: (newValue: boolean) => void
}

const HideSidebarContext = createContext({} as HideSidebar)
const useHideSidebarContext = () => useContext(HideSidebarContext)

export { useHideSidebarContext, HideSidebarContext}