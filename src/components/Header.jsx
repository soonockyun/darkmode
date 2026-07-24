import { useContext } from "react"
import { ThemeCotext } from "../contexts/ThemeContext"

function Header() {
  const {isDark} = useContext(ThemeCotext)
  return (
    <header
      className="header"
      style= {{
        backgroundColor: isDark ? "black" : "lightgray",
        color : isDark ? "white" : "black"
      }}
    >
      <h1>Welcom 홍길동!</h1>
    </header>
  )
}

export default Header