import { useContext, useState, createContext, useEffect } from "react";

const SidebarContext = createContext(undefined);

export const useSidebar = ()=>{
    const context = useContext(SidebarContext);
    if(!context){
        throw new Error("useSidebar must be used within a SidebarProvider")
    }

    return context;

}

export const SidebarProvider = ({children})=>{
    const [isExpanded, setIsExpanded] = useState(true);
    const [isMobileOpened, setIsMobileOpened] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [activeItem, setActiveItem] = useState(null);
    const [openSubmenu, setOpenSubmenu] = useState(null);

    useEffect(()=>{
        const handleResize = ()=>{
            const mobile = window.innerWidth < 1280;
            setIsMobile(mobile);
            if(!isMobile){
                setIsMobile(false);
            }
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return ()=>{
            window.removeEventListener('resize', handleResize);
        }
    },[]);

    const toggleSidebar = ()=>{
        setIsExpanded((prev)=>!prev);
    }

    const toggleMobileSidebar = ()=>{
        setIsMobileOpened((prev)=>!prev);
    }

    const toggleSubmenu = ()=>{
        setOpenSubmenu((prev)=>!prev);
    }

    return (
        <SidebarContext.Provider value={{isExpanded: isMobile ? false: isExpanded, isMobileOpened, isHovered, activeItem, openSubmenu, toggleSidebar, toggleMobileSidebar, setIsHovered, setActiveItem, toggleSubmenu, setIsMobileOpened}}>
            {children}
        </SidebarContext.Provider>
    )
}