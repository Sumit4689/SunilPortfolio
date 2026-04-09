export default function Navbar() {
    return (
        <>
            <header>
                <div className="bg-black text-white flex px-12 py-4 justify-between">
                    <div className="logo font-bold text-[#ffffff] text-lg tracking-widest">SUNIL RATHOD</div>
                    <div className="Navlinks">
                        <ul className="flex gap-6 text-[#8f8f8f] font-bold">
                            <li><a href="">Work</a></li>
                            <li><a href="">About</a></li>
                            <li><a href="">Contact</a></li>
                        </ul>
                    </div>
                </div>
            </header>
        </>
    )
}