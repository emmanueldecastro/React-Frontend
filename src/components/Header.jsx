const Header = ({name, course}) =>{
    return(
        <>
        
        <h1 className="text-5xl bg-purple-400 p-5 text-white shadow-2xl hover:bg-purple-300 font-bold mb-5">{name}</h1>
        <h2 className="text-5xl bg-purple-400 p-5 text-white shadow-2xl hover:bg-purple-300 font-bold ">{course}</h2>
        </>
    )
}

export default Header;