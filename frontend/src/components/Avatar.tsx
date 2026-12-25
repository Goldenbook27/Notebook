export const Avatar = ({name, size=6, text="xs"}:{name:string, size?: number, text?: string})=>{
    return(
        <>
        <div className={`relative inline-flex items-center justify-center w-${size} h-${size} overflow-hidden bg-gray-500 rounded-full`}>
            <span className={`font-medium text-${text}`}>{name[0].toUpperCase()}</span>
        </div>
        </>
    )
}