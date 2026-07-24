import { useContext } from "react"
import { ThemeCotext } from "../contexts/ThemeContext"

function Footer () {
  const {isDark, setIsDark} = useContext(ThemeCotext)
  const toggleTheme = () => {
    setIsDark(!isDark)
  }
  return (
    <footer
      className="footer"
      style= {{
        backgroundColor: isDark ? "black" : "lightgray",
      }}
    >
      <button className="button" onClick={toggleTheme}>
        Dark Mode
      </button>
    </footer>
  )
}

export default Footer